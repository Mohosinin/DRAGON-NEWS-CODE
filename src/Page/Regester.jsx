import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Regester = () => {
    const { createUser, setUser, updateUser } = use(AuthContext)
    const [nameErorr, setNameErorr] = useState("");

    const navigate= useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        const from = e.target;
        const name = from.name.value;
        if (name.length < 5) {
            setNameErorr("Name Should be more then 5 character")
            return;
        }
        else {
            setNameErorr("")
        }
        const photoUrl = from.photoUrl.value;
        const email = from.email.value;
        const password = from.password.value;
        createUser(email, password)
            .then(result => {
                const user = result.user;
                // console.log(user);
                updateUser({ displayName: name, photoURL: photoUrl })
                    .then(() => {
                        setUser({...user,displayName: name, photoURL: photoUrl});
                        navigate("/")
                    })
                    .catch((error) => {
                        console.log(error);
                        setUser(user)
                    });


            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                console.log("error code and messsage", errorCode, errorMessage);

            });


    }
    return (
        <div className='flex justify-center min-h-screen items-center'>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
                <h2 className='font-semibold text-2xl text-center'>Register your account</h2>
                <div className="card-body">
                    <form onSubmit={handleRegister}>
                        <fieldset className="fieldset">
                            {/* name */}
                            <label className="label">Name</label>
                            <input type="text" className="input" placeholder="Your Name"
                                name="name"
                                required />
                            {
                                nameErorr && <p className='text-xs text-error'>{nameErorr}</p>
                            }
                            {/* imageUrl */}
                            <label className="label">Photo URL</label>
                            <input type="text" className="input" placeholder="Photo URL"
                                name="photoUrl"
                                required />
                            {/* email */}
                            <label className="label">Email</label>
                            <input type="email" className="input" placeholder="Email"
                                name="email"
                                required />
                            {/* password */}
                            <label className="label">Password</label>
                            <input type="password" className="input" placeholder="Password"
                                name="password"
                                required />

                            <button type='submit' className="btn btn-neutral mt-4">Register</button>

                            <p className='font-semibold text-center pt-5'>Already Have An Account ? <Link className='text-secondary hover:text-red-800 underline' to="/auth/login">Login</Link></p>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Regester;