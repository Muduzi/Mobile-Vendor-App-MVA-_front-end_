import { AuthProvider } from './context/authenticationContext';
import AppNavigator from './navigation/appNavigation';


const App = () => {
    return(
        <AuthProvider>
            <AppNavigator />
        </AuthProvider>
    )
};

export default App;
