export const isValidForm = (email, pw, name, isSignIn) => {
    const isValidEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        .test(email);
    
    const isValidPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
        .test(pw);

    if(!isSignIn) {
        if(!name || name.trim().length === 0) return "Name cannot be empty";
    }

    if(!isValidEmail) return "Email is not valid";
    if(!isValidPassword) return "Password must contain capital, small letters, numbers and special characters";

    return null;


}