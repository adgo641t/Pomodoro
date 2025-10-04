import { useState, useEffect } from 'react';
import './pomodoro.css';

export default function pomodoro() {
    const [isActive,setIsActive] = useState(false);
    const [time,setTime] = useState(1500);

    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    
    useEffect(()=> {
        let interval: any;

        if(isActive) {
            interval = setInterval(() => {
                setTime(prevTime => {
                    if(prevTime === 0) {
                        setIsActive(false);
                        return 0;
                    }
                    return prevTime - 1;
                });
            }, 1000)
        }
        return () => clearInterval(interval);
    },[isActive]);



    return(
        <>
        <div className='logo'>
        <img src="./public/Get.png" alt="" />
        </div>
            <div className='pomodoro'>
                <h1 className='mb-4 text-4xl font-extrabold leading-none tracking-tight'>Pomodoro Timer</h1>
                <div className="flex flex-col items-center gap-6 mt-6">

                    {/* Botones de presets */}
                    <div className="flex gap-4">
                        <button
                        className=" bt px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        onClick={() => { setTime(25 * 60); setIsActive(false); }}
                        >
                        Pomodoro
                        </button>
                        <button
                        className="bt px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        onClick={() => { setTime(5 * 60); setIsActive(false); }}
                        >
                        Short Brake
                        </button>
                        <button
                        className="bt px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        onClick={() => { setTime(10 * 60); setIsActive(false); }}
                        >
                        Long brake
                        </button>
                    </div>
                        <br />
                    </div>
                <p className='timer'>{minutes.toString().padStart(2,'0')}:{seconds.toString().padStart(2,'0')}</p>
               
                    <div className='flex flex-col gap-6 items-center'>
                            
                    <div className='controls flex gap-2 items-center'>
                        <button onClick={()=> setIsActive(true)} className="bt">
                        Start
                        </button>
                    </div>
                </div>
            </div>
            <iframe
                    className="h-35 spotify-embed fixed bottom-10 left-15 z-50 rounded-xl overflow-hidden"
                    src="https://open.spotify.com/embed/track/7rwJRgkdhi7xcyqe0BQvP4"
                    width="300"
                    height="80"
                    frameBorder="0"
                    allow="encrypted-media"
                    allowTransparency={true}
                    ></iframe>
        </>
    );
}

