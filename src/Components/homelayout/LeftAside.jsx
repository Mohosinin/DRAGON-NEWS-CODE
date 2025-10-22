import React, { Suspense } from 'react';
import Catagorties from '../Catagorties';

const LeftAside = () => {
    return (
        <div>
            <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
                <Catagorties></Catagorties>
            </Suspense>
        </div>
    );
};

export default LeftAside;