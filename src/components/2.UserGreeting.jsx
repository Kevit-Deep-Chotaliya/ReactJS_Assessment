//Child component

const UserGreeting = ({ name, role }) => {

    const getGreeting = () => {
        if (role === "admin") {
            return "Welcome Admin. You have full access.";
        }
        else if (role === "developer") {
            return "Welcome Developer.";
        }
        else if (role === "user") {
            return "Welcome User! Enjoy your experience.";
        }
        else {
            return "Welcome Guest!";
        }
    };

    return (
        <div>
            <h2>2. UserGreeting Component</h2>
            <h2>Hello, {name}!</h2>
            <p>Role: {role}</p>
            <h3>{getGreeting()}</h3>
        </div>
    );
};

export default UserGreeting;
