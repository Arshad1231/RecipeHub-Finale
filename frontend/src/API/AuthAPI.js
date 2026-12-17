const BASE_URL = import.meta.env.VITE_API_URL

export const UserLoginCRUD  = async(data)=>{
    try{
        const reponse = await fetch(
            `${BASE_URL}/api/user/login`,
            {
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify(data)
            }
        )
        if (!reponse.ok){
            throw new Error(`HTTP Error: ${reponse.status}`);   
        }

        return reponse.json()
    }
    catch(error){
        console.log("Error in UserLoginCRUD:", error);
        throw error;
    }
}

export const UserSignUpCRUD = async(data)=>{
    try {
        const response = await fetch(
            `${BASE_URL}/api/user/signup`,
            {
                method: 'POST',
                body: JSON.stringify(data),
                headers: {
                    'Content-Type': 'application/json'
                },  
            }
        )
        if (!response.ok){
            throw new Error(`HTTP Error: ${response.status}`);
        }
        return response.json()
    } catch (error) {
        console.log("Error in UserSignUpCRUD:",error)
        throw error
    }
}