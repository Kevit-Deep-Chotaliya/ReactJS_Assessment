import { useContext } from 'react';
import { ThemeContext, UserContext } from '../../App';

const ChildC = () => {

    const user = useContext(UserContext);
    const { theme, setTheme } = useContext(ThemeContext);

    const ToggleTheme = () => {
        if (theme === 'light') {
            setTheme("dark");
        } else {
            setTheme("light");
        }
    };

    return (
        <div>
            <h2>7. Theme Switching</h2>
            <button onClick={ToggleTheme}>
                Change Theme
            </button>

            <h2>Current Theme: {theme}</h2>

            <h2>Data: {user.name}</h2>
        </div>
    );
};

export default ChildC;