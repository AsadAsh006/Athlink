// export type AuthStackParamList = {
//     Loginscreen: undefined;
//     Registraionscreen: undefined;
//     OTPVerifyAccount: undefined;
//     // Add other auth screens here
// };

// export type ProfileStackParamList = {
//     UpgradetoAthlinkplusScreen: undefined;
//     PersonalDetailscreen: undefined;
//     Settingsscreen: undefined;
//     // Add other profile screens here
// };

// // Combine both stacks into a root stack
// export type RootStackParamList = {
//     AuthStack: NavigatorScreenParams<AuthStackParamList>;
//     Profilestack: NavigatorScreenParams<ProfileStackParamList>;
// };

import { AppStrings } from ".";

export type RootStackParamList = {
    [key in typeof AppStrings[keyof typeof AppStrings]]: undefined; // Each screen has no parameters
};


export default {
    //stack
    AuthStack: 'Authstack',
    Profilestack: 'Profilestack',
    Bottombar: 'bottombar',


    //Screens
    Splash: 'Splash',
    OnBorading: 'Onborading',
    Loginscreen: 'Loginscreen',
    Registraionscreen: 'Signupscreen',
    OTPVerifyAccount: "OTPverifyuser",
    Createusername: 'createusername',
    Enablelocation: "enablelocation",
    Forgotpasswordscreen: "forgotpassword",
    Otpforgotpassword: 'Otpforgotpassword',
    Resetpassword: 'Resetpassword',
    PersonalDetailscreen: "PersonalDetail",
    Promptscreen: 'Prompt',
    SocialAccounts: 'SocialAccounts',
    Selecetinterest: 'Selecetinterest',
    AboutScreen: 'AboutScreen',
    AchievementScreen: 'AchievementScreen',
    UpgradetoAthlinkplusScreen: 'UpgradetoAthlinkplus',
    Settingsscreen: 'Settingsscreen',
    Accountscreen: 'Accountscreen',
    Resultsscreen: 'Resultsscreen',
    Notifiactionscreen: 'Notifiactionscreen',
    Addimagescreen: 'Addimagescreen',
    Selectlanguagescreen: 'Selectlanguagescreen',
    Subscriptionscreen: "Subscriptionscreen",
    Subscirptionthanksscreen: "Subscirptionthanksscreen",
    PersonalInformationscreen: 'PersonalInformationscreen',
    Editprofilescreen: 'Editprofilescreen',
    PrivacyPolicyscreen: 'PrivacyPolicyscreen',
    TermsofServicescren: 'TermsofServicescreen',
    Profileeventsscreen: 'Profileeventsscreen',




    //bottomscreens
    HomeScreen: 'HomeScreen',
    Eventscreen: 'Eventscreen',
    Chatscreen: 'Chatscreen',
    Profilescreen: 'Profilescreen',


    //LoginScreen
    Welcome: 'Welcome to Athlink!',
    hellothere: 'Hello there, Log in to continue!',
    Enteremail: 'Enter Email',
    Enterpassword: 'Enter password',
    Forgotpassword: 'Forgot Password?',
    Login: 'Login',
    CreateAccount: 'Create Account',
    SigninwithGoogle: 'Sign in with Google',
    SigninwithFacebook: 'Sign in with Facebook',
    SigninwithAppleID: "Sign in with Apple ID",

    //SignupScreen
    Createaccount: "Create Account!",
    Pleaseenteryourdetailstoproceed: "Please enter your details to proceed ",
    Enterfullname: "Enter full name",
    Enterconfirmpassword: "Enter confirm password",
    Register: "Register",

    //OTP verify account
    VerifyAccount: "Verify Account",
    Verifyyouraccountbyentering: "Verify your account by entering verification code sent to ",
    Confirm: "Confirm",
    Resend: "Resend",
    abcdgmail: 'abcd@gmail.com',
    Codewillresendin: 'Code will resend in',

    //createusername
    ChooseUsername: "Choose Username",
    Enteryouruniqueusername: "Enter your unique username",
    Username: "Username",
    Next: 'Next',

    //Forgotpassword
    ForgotPasswordd: 'Forgot Password',
    Enteryourregisteredemail: 'Enter your registered email address to get verification code',
    Send: 'Send',

    //Resetpassword
    ResetPassword: 'Reset Password',
    Enteryournewpasswordandconfirmpassword: 'Enter your new password and confirm password',

    //Enablelocation
    Location: "Location",
    EnableyourLocation: 'Enable your Location, so we could find the best match near you!',
    EnableLocation: 'Enable Location',

    //Personal Details
    PersonalDetails: 'Personal Details',
    EnterYourPersonalDetails: 'Enter Your Personal Details.',
    SelectLanguage: 'Select Language',
    calendardate: '12-5-2024',
    PostalCode: 'Postal Code',
    Gender: 'Gender',

    //prompts
    Prompts: 'Prompts',
    Showcaseyourpersonality: 'Showcase your personality to the community by adding a profile prompt.',

    //Social Accounts
    ConnectSocialAccounts: 'Connect Social Accounts',
    Connectyoursocialaccounts: 'Connect your social accounts.',
    Continue: 'Continue',

    //selectinterest 
    SelectInterest: 'Select Interest',
    Pleaseselectuptofivesports: 'Please select up to five sports interests to help you find the best players aligned with your preferences.',
    SelectSport: 'Select Sport',
    SelectExperienceLevel: 'Select Experience Level',
    Add: 'Add',

    //profilesection
    Profile: 'Profile',


    //About
    UpgradetoAthlink: 'Upgrade to Athlink +',
    Aboutme: 'About me',
    Imadedicatedrunner: "I'm a dedicated runner who thrives on the thrill of the race. I give my best in every run, always aiming to improve my speed and endurance. Discipline and perseverance are my core strengths. Off the track, I enjoy studying training techniques and staying updated with running events.",

    //Achievement
    Playedmatch: "Total Match Played",
    Win: "Total Win",
    matchNo: '120',
    TotalWin: '74',
    like: '26',
    female: 'Female',
    NewYork: 'NewYork',
    laguage: 'Language',
    English: 'English',
    Germen: 'Germen',
    SportRef: 'Sports Preference',
    Cricket: 'Cricket',
    VollyBall: 'Vollyball',
    Workout: 'Workout',
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    expert: 'expert',

    //Settings
    settingandprivacy: 'Settings & Privacy',
    Account: "Account",
    Notificationson: "Notifications on",
    Subscription: "Subscription",
    Events: "Events",
    Language: "Language",
    PrivacyPolicy: "Privacy Policy",
    TermsofService: 'Terms of Service',
    Logout: "Logout",
    Areyousure: 'Are you sure you want to logout',
    No: "No",
    Yes: "Yes",

    //Account
    Bookmarks: 'Bookmarks',
    Images: "Images",
    SportsInterest: 'Sports Interest',
    DeleteAccount: 'Delete Account',
    Areyousuredeleteaccout: 'Are you sure you want to delete this account',

    // Leader Board 
    Leader: "Leader",
    tennis: "Tennis Match",
    jackson: 'Jackson',
    Eiden: 'Eiden',
    Emma: "Emma Aria",
    Leadusername: "@username",

    //addimage
    image: 'image',
    Addimage: "Add image",

    //thankorsubscription
    Thankyouforpurchasing: 'Thank you for purchasing our premium subscription!',
    Weappreciateyoursupport: 'We appreciate your support and hope you enjoy the exclusive benefits and features.',
    GOTOHOME: 'GO TO HOME',
}