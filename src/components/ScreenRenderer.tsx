import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSession } from '../context/SessionContext';
import { login } from '../services/mockAdapters';
import { colors, radius, spacing } from '../theme';
import type { ScreenAction, ScreenConfig } from '../types';
import { ActionButton } from './ActionButton';
import { AppShell } from './AppShell';
import { Logo } from './Logo';
import { ActionGrid, Card, Chips, DateStrip, FormFields, ListItems, Metrics, SearchBar, SectionTitle, Sections, TimeSlots } from './UiBlocks';

function HeroIcon({ name, danger = false }: { name: string; danger?: boolean }) {
  return <View style={[styles.heroIcon, danger && { backgroundColor: colors.dangerSoft }]}><Ionicons name={name as never} size={56} color={danger ? colors.danger : colors.primary}/></View>;
}

export function ScreenRenderer({ config }: { config: ScreenConfig }) {
  const router = useRouter();
  const { setSession, setPatientProfile, patientProfile } = useSession();
  
  // Local state for forms and validation
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleFieldChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const navigateRoute = (route?: string, replace = false) => {
    if (!route) return;
    if (Platform.OS === 'web') {
      const location = (globalThis as { location?: { assign: (url: string) => void; replace: (url: string) => void } }).location;
      if (location) {
        replace ? location.replace(route) : location.assign(route);
        return;
      }
    }
    replace ? router.replace(route as never) : router.push(route as never);
  };

  const handleAction = async (action?: ScreenAction) => {
    if (!action) return;

    // Intercept specific patient onboarding flows
    if (config.role === 'patient') {
      // 1. Mobile Login
      if (config.id === 'shared_002_mobile_login' && action.label === 'Continue') {
        const mobile = formData['Mobile number'];
        if (!mobile || !/^\d{10}$/.test(mobile)) {
          setErrors({ 'Mobile number': 'Please enter a valid 10-digit mobile number' });
          return;
        }
        setPatientProfile({ mobile }); // Temporarily store for OTP screen
        navigateRoute(action.route);
        return;
      }

      // 2. OTP Verification
      if (config.id === 'shared_003_otp_verification' && action.label === 'Verify OTP') {
        const otpStr = (formData['otp'] || '').padEnd(6, ' ').slice(0, 6);
        if (otpStr.length < 6 || otpStr.includes(' ')) {
           setErrors({ 'otp': 'Please enter a 6-digit OTP' });
           return;
        }
        
        setIsLoading(true);
        try {
          const response = await login({ identifier: patientProfile?.mobile || '', otp: otpStr, role: 'patient' });
          setSession('patient', response.token);
          
          if (response.isNewUser) {
             navigateRoute('/patient/patient_001_create_profile', true);
          } else {
             navigateRoute('/patient/patient_003_home', true);
          }
        } catch (error: any) {
          setErrors({ 'otp': error.message || 'Verification failed' });
        } finally {
          setIsLoading(false);
        }
        return;
      }

      // 3. Create Profile
      if (config.id === 'patient_001_create_profile' && action.label === 'Continue') {
        const newErrors: Record<string, string> = {};
        const name = formData['Full name'];
        const gender = formData['Gender'];
        const dob = formData['Date of birth (DD/MM/YYYY)'];

        if (!name || name.trim().length < 2) newErrors['Full name'] = 'Name is required';
        if (!gender) newErrors['Gender'] = 'Gender is required';
        if (!dob) newErrors['Date of birth (DD/MM/YYYY)'] = 'Date of birth is required';

        if (Object.keys(newErrors).length > 0) {
          setErrors(newErrors);
          return;
        }

        setPatientProfile({ name, gender, dob });
        navigateRoute(action.route);
        return;
      }

      // 4. Select Location
      if (config.id === 'patient_002_select_location' && action.label === 'Confirm Location') {
         // Optionally save location to profile here if a form existed for it, 
         // but for now, we just pass through as the UI is static chips/search.
         navigateRoute(action.route, true);
         return;
      }
    }

    // Default generic navigation for all other screens/actions
    navigateRoute(action.route);
  };

  const navigate = (a?: ScreenAction) => handleAction(a);

  const isAuth = ['login','otp','splash'].includes(config.kind);
  const showBack = !['splash'].includes(config.kind);
  const title = isAuth ? '' : config.title;

  const handleOtpChange = (text: string) => {
    setFormData({ otp: text });
    if (errors['otp']) setErrors({ otp: '' });
  };

  const body = useMemo(() => {
    if (isLoading) {
      return (
         <View style={styles.centered}>
           <ActivityIndicator size="large" color={colors.primary} />
           <Text style={styles.heroText}>Processing...</Text>
         </View>
      );
    }

    switch (config.kind) {
      case 'splash':
        return <View style={styles.centered}><Logo/><HeroIcon name="heart-circle-outline"/><Text style={styles.heroTitle}>{config.title}</Text><Text style={styles.heroText}>{config.subtitle}</Text>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}</View>;
      case 'login':
        return <View style={styles.authWrap}><Logo/><Text style={styles.heroTitle}>{config.title}</Text><Text style={styles.heroText}>{config.subtitle}</Text><Card style={{width:'100%'}}><View style={styles.rolePills}><Text style={styles.rolePill}>Doctor</Text><Text style={styles.rolePill}>Staff</Text><Text style={[styles.rolePill,styles.rolePillActive]}>{config.role==='admin'?'Admin':config.role}</Text></View><FormFields fields={config.fields} values={formData} onChange={handleFieldChange} errors={errors} />{config.secondary?<Pressable onPress={()=>navigate(config.secondary)}><Text style={styles.forgot}>{config.secondary.label}</Text></Pressable>:null}{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}</Card></View>;
      case 'otp':
        const otpValue = formData['otp'] || '';
        return <View style={styles.centered}><HeroIcon name="shield-checkmark-outline"/><Text style={styles.heroTitle}>{config.title}</Text><Text style={styles.heroText}>{config.subtitle}</Text><View style={styles.otpRow}>{Array.from({length:6}).map((_,i)=><TextInput key={i} maxLength={1} keyboardType="number-pad" style={[styles.otp, errors['otp'] && { borderColor: colors.danger }]} value={otpValue[i] || ''} onChangeText={(text) => { const newOtp = otpValue.substring(0, i) + text + otpValue.substring(i + 1); handleOtpChange(newOtp); }} />)}</View>{errors['otp'] ? <Text style={{ color: colors.danger, fontSize: 13, marginTop: -8 }}>{errors['otp']}</Text> : null}{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}{config.secondary?<ActionButton action={config.secondary} onPress={()=>navigate(config.secondary)}/>:null}</View>;
      case 'dashboard':
        return <><Metrics stats={config.stats}/><SectionTitle>Quick Actions</SectionTitle><ActionGrid actions={config.actions} onAction={navigate}/><Sections sections={config.sections}/>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}</>;
      case 'list': case 'search': case 'notifications':
        return <><SearchBar placeholder={`Search ${config.title.toLowerCase()}`}/><Chips chips={config.chips}/>{config.actions?<ActionGrid actions={config.actions} onAction={navigate}/>:null}<ListItems items={config.items} onPress={() => navigateRoute(config.itemRoute)}/>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}{config.secondary?<ActionButton action={config.secondary} onPress={()=>navigate(config.secondary)}/>:null}</>;
      case 'detail': case 'profile': case 'billing': case 'consultation':
        // Show actual profile data on patient home if available
        const profileName = config.id === 'patient_003_home' && patientProfile?.name ? patientProfile.name : (config.kind==='billing'?'SehatCare Transaction':'Rahul Sharma');
        return <><View style={styles.profileHeader}><View style={styles.avatarLarge}><Ionicons name={config.kind==='billing'?'receipt-outline':'person-outline'} size={34} color={colors.primary}/></View><View style={{flex:1}}><Text style={styles.profileName}>{profileName}</Text><Text style={styles.profileMeta}>{config.subtitle}</Text></View></View><Metrics stats={config.stats}/><Sections sections={config.sections}/><ActionGrid actions={config.actions} onAction={navigate}/>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}{config.secondary?<ActionButton action={config.secondary} onPress={()=>navigate(config.secondary)}/>:null}</>;
      case 'form':
        return <><Card><FormFields fields={config.fields} values={formData} onChange={handleFieldChange} errors={errors}/></Card>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}{config.secondary?<ActionButton action={config.secondary} onPress={()=>navigate(config.secondary)}/>:null}</>;
      case 'calendar':
        return <><Card><SectionTitle>Select Date</SectionTitle><View style={{height:12}}/><DateStrip/></Card><Card><SectionTitle>Available Slots</SectionTitle><View style={{height:12}}/><TimeSlots/></Card><Chips chips={config.chips}/>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}{config.secondary?<ActionButton action={config.secondary} onPress={()=>navigate(config.secondary)}/>:null}</>;
      case 'queue':
        return <><Metrics stats={config.stats}/><Chips chips={config.chips ?? ['All','Waiting','In Consultation']}/><ListItems items={config.items}/>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}</>;
      case 'reports':
        return <><Metrics stats={config.stats}/><Card><SectionTitle>Performance Trend</SectionTitle><View style={styles.chart}>{[42,68,55,82,74,94].map((h,i)=><View key={i} style={[styles.bar,{height:h}]}/>)}</View><View style={styles.axis}>{['Jan','Feb','Mar','Apr','May','Jun'].map(m=><Text key={m} style={styles.axisLabel}>{m}</Text>)}</View></Card><Sections sections={config.sections}/>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}</>;
      case 'video':
        return <View style={{gap:16}}><View style={styles.video}><View style={styles.remotePerson}><Ionicons name="person" size={72} color="#fff"/></View><View style={styles.pip}><Ionicons name="person" size={32} color="#fff"/></View><Text style={styles.videoName}>Secure Consultation</Text></View><View style={styles.videoControls}>{['videocam','mic','chatbubble-ellipses'].map(n=><View key={n} style={styles.control}><Ionicons name={n as never} size={22} color="#fff"/></View>)}</View>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}</View>;
      case 'waiting':
        return <View style={styles.centered}><HeroIcon name="hourglass-outline"/><Text style={styles.heroTitle}>{config.title}</Text><Text style={styles.heroText}>{config.subtitle}</Text><Metrics stats={config.stats}/>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}{config.secondary?<ActionButton action={config.secondary} onPress={()=>navigate(config.secondary)}/>:null}</View>;
      case 'processing':
        return <View style={styles.centered}><ActivityIndicator size="large" color={colors.primary}/><Text style={styles.heroTitle}>{config.title}</Text><Text style={styles.heroText}>{config.subtitle}</Text>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}{config.secondary?<ActionButton action={config.secondary} onPress={()=>navigate(config.secondary)}/>:null}</View>;
      case 'success':
        return <View style={styles.centered}><HeroIcon name="checkmark-circle"/><Text style={styles.heroTitle}>{config.title}</Text><Text style={styles.heroText}>{config.subtitle}</Text><Sections sections={config.sections}/>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}{config.secondary?<ActionButton action={config.secondary} onPress={()=>navigate(config.secondary)}/>:null}</View>;
      case 'warning': case 'error': case 'empty':
        return <View style={styles.centered}><HeroIcon name={config.kind==='empty'?'file-tray-outline':config.kind==='warning'?'warning-outline':'cloud-offline-outline'} danger={config.kind!=='empty'}/><Text style={styles.heroTitle}>{config.title}</Text><Text style={styles.heroText}>{config.subtitle}</Text><FormFields fields={config.fields} values={formData} onChange={handleFieldChange} errors={errors}/>{config.primary?<ActionButton action={config.primary} onPress={()=>navigate(config.primary)}/>:null}{config.secondary?<ActionButton action={config.secondary} onPress={()=>navigate(config.secondary)}/>:null}</View>;
      default:
        return <Text>{config.title}</Text>;
    }
  }, [config, formData, errors, isLoading, patientProfile, navigate]);

  return <AppShell role={config.role} title={title} subtitle={isAuth ? undefined : config.subtitle} showBack={showBack} showBottomNav={Boolean(config.showBottomNav)}>{body}</AppShell>;
}

const styles = StyleSheet.create({
  centered:{minHeight:540,alignItems:'center',justifyContent:'center',gap:16,width:'100%'},authWrap:{alignItems:'center',gap:15,width:'100%',paddingTop:20},heroIcon:{width:110,height:110,borderRadius:55,backgroundColor:colors.primarySoft,alignItems:'center',justifyContent:'center'},heroTitle:{fontSize:26,fontWeight:'900',color:colors.text,textAlign:'center'},heroText:{color:colors.muted,textAlign:'center',lineHeight:21,maxWidth:340},rolePills:{flexDirection:'row',backgroundColor:colors.background,borderRadius:radius.md,padding:4,marginBottom:16},rolePill:{flex:1,textAlign:'center',paddingVertical:9,textTransform:'capitalize',color:colors.muted,fontWeight:'700'},rolePillActive:{backgroundColor:'#fff',borderRadius:11,color:colors.primary,overflow:'hidden'},forgot:{color:colors.primary,fontWeight:'700',textAlign:'right',marginVertical:12},otpRow:{flexDirection:'row',gap:8},otp:{width:44,height:52,borderWidth:1,borderColor:colors.border,borderRadius:12,backgroundColor:'#fff',textAlign:'center',fontSize:22,fontWeight:'800'},profileHeader:{flexDirection:'row',alignItems:'center',gap:14,backgroundColor:'#fff',borderWidth:1,borderColor:colors.border,borderRadius:radius.md,padding:spacing.md},avatarLarge:{width:64,height:64,borderRadius:32,backgroundColor:colors.primarySoft,alignItems:'center',justifyContent:'center'},profileName:{fontSize:18,fontWeight:'900',color:colors.text},profileMeta:{marginTop:5,color:colors.muted,lineHeight:18},chart:{height:120,marginTop:18,flexDirection:'row',alignItems:'flex-end',justifyContent:'space-around',borderBottomWidth:1,borderBottomColor:colors.border},bar:{width:24,backgroundColor:colors.primary,borderRadius:6},axis:{flexDirection:'row',justifyContent:'space-around',marginTop:8},axisLabel:{fontSize:11,color:colors.muted},video:{height:500,borderRadius:radius.lg,backgroundColor:'#202A2F',overflow:'hidden',alignItems:'center',justifyContent:'center'},remotePerson:{width:150,height:150,borderRadius:75,backgroundColor:'#44545A',alignItems:'center',justifyContent:'center'},pip:{position:'absolute',right:16,top:16,width:80,height:110,borderRadius:14,backgroundColor:colors.primary,alignItems:'center',justifyContent:'center'},videoName:{position:'absolute',left:18,bottom:18,color:'#fff',fontSize:18,fontWeight:'800'},videoControls:{flexDirection:'row',justifyContent:'center',gap:18},control:{width:52,height:52,borderRadius:26,backgroundColor:colors.dark,alignItems:'center',justifyContent:'center'}
});
