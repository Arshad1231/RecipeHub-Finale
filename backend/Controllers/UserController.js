exports.UserloginController = (req, res) => {
    console.log('Login Controller is working');
    res.json({ message: 'login Controller is working' });
    
}
exports.UserSignUpController=(req,res)=>{
    console.log('User Sign Up Controller is working');
    console.log(req.body)
    res.json({ message: 'User Sign Up Controller is working' });

}