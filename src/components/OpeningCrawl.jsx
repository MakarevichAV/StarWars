//import {openingCrawl} from "../utils/constants.js";

import {useEffect, useState} from "react";
import {baseUrl} from "../utils/constants.js";

const OpeningCrawl = () => {
    const [openingCrawl, setOpeningCrawl] = useState();
    useEffect(() => {
        const opening_crawl = sessionStorage.getItem("opening_crawl");
        if (opening_crawl) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setOpeningCrawl(opening_crawl);
        } else {
            const episode = Math.floor(Math.random() * 6) + 1;
            fetch(`${baseUrl}/v1/films/${episode}`)
                .then(res => res.json())
                .then(data => {
                    setOpeningCrawl(data.opening_crawl);
                    sessionStorage.setItem("opening_crawl", data.opening_crawl);
                })
                .catch(() => setOpeningCrawl("Error loading opening crawl"));
        }

    }, [])
    return (
        <>
            {
                openingCrawl ?
                    <p className="far-galaxy">{openingCrawl}</p>
                    :
                    <p className="far-galaxy">
                        <span className={"spinner-border-sm spinner-border"}></span>
                    </p>
            }
        </>
    );
};

export default OpeningCrawl;