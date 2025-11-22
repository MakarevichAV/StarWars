import React, {useEffect} from 'react';
import './Contact.css';
import {baseUrl} from "../../utils/constants.js";

const Contact = () => {
    const [planetList, setPlanetList] = React.useState([]);
    useEffect(() => {
        const data = localStorage.getItem('planets');
        const time_planets = localStorage.getItem('time_planets');
        const now = Date.now();
        if (data && time_planets && (now - time_planets) < 2_592_000_000) {
            const planets = JSON.parse(data);
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setPlanetList(planets);
        } else {
            const planets = [];
            fetch(`${baseUrl}/v1/planets`)
            .then(res => res.json())
            .then(data => {
                data.forEach((planet) => {
                    planets.push(planet.name);
                })
                setPlanetList(planets);
                localStorage.setItem('planets', JSON.stringify(planets));
                localStorage.setItem('time_planets', Date.now());
            })
        }
    }, [])
    return (
        <div className="container">
            <form>

                <label htmlFor="fname">First Name</label>
                <input type="text" id="fname" name="firstname" placeholder="Your name.."/>

                <label htmlFor="lname">Last Name</label>
                <input type="text" id="lname" name="lastname" placeholder="Your last name.."/>

                <label htmlFor="country">Country</label>
                <select id="country" name="country">
                    {planetList.map(planet => (
                        <option value={planet}>{planet}</option>
                    ))}
                    {/*<option value="australia">Australia</option>*/}
                    {/*<option value="canada">Canada</option>*/}
                    {/*<option value="usa">USA</option>*/}
                </select>

                <label htmlFor="subject">Subject</label>
                <textarea id="subject" name="subject" rows="5" cols="50" rows="5" placeholder="Write something.."></textarea>

                <input type="submit" value="Submit"/>

            </form>
        </div>
    );
};

export default Contact;