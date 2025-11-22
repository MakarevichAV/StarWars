import {useEffect, useState} from 'react';
import {baseUrl} from "../utils/constants.js";

const AboutMe = () => {
    const [aboutMe, setAboutMe] = useState();
    const [err, setErr] = useState('');
    useEffect(() => {
        const data = localStorage.getItem("aboutMe");
        const time_about = localStorage.getItem("time_about");
        const now = Date.now();
        if (data && time_about && (now - time_about) < 2_592_000_000) {
            const aboutMe = JSON.parse(data);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setAboutMe(aboutMe);
        } else {
            fetch(`${baseUrl}/v1/peoples/1`)
                .then(res => res.json())
                .then(data => {
                    setAboutMe(data);
                    localStorage.setItem("aboutMe", JSON.stringify(data));
                    localStorage.setItem("time_about", Date.now());
                })
                .catch(err => {
                    setErr(err);
                });

        }
    }, []);
    return (
        <>
            {!aboutMe ?
                !err
                    ?
                    <p className="far-galaxy">
                        <span className={"spinner-border-sm spinner-border"}></span>
                    </p>
                    :
                    <>Error: Something went wrong</>

                :

                <div className="far-galaxy">
                    <p>Name: {aboutMe.name}</p>
                    <p>Gender: {aboutMe.gender}</p>
                    <p>Skin color: {aboutMe.skin_color}</p>
                    <p>Hair color: {aboutMe.hair_color}</p>
                    <p>Height: {aboutMe.height}</p>
                    <p>Eye color: {aboutMe.eye_color}</p>
                    <p>Mass: {aboutMe.mass}</p>
                    <p>Birth year: {aboutMe.birth_year}</p>
                </div>

            }
        </>
    );
};

export default AboutMe;