import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Header from '../Components/Header';
import LatestNewa from '../Components/LatestNewa';
import Navbar from '../Components/Navbar';
import LeftAside from '../Components/homelayout/LeftAside';
import RightAside from '../Components/homelayout/RightAside';
import Loading from '../Page/Loading';

const HomeLayout = () => {
    const{state} = useNavigation()
    return (
        <div>

            <header>
                <Header></Header>
                <section className='w-11/12 mx-auto my-3'>
                    <LatestNewa></LatestNewa>
                </section>
                <nav className='w-11/12 mx-auto my-3'>
                    <Navbar></Navbar>
                </nav>
            </header>

            <main className='w-11/12 mx-auto my-3 grid grid-cols-12 gap-5'>
                <aside className='col-span-3'>
                    <LeftAside></LeftAside>
                </aside>
                <section className='main col-span-6'>
                  {state=="loading"? <Loading/> : <Outlet></Outlet> }  
                </section>
                <aside className='col-span-3'>
                    <RightAside></RightAside>
                </aside>
            </main>


        </div>
    );
};

export default HomeLayout;