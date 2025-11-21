import React, { useEffect, useState } from 'react'
import {useSelector,useDispatch} from "react-redux"
import Container from 'react-bootstrap/Container';
import { FaCloudSun } from "react-icons/fa";
import axios from "axios"
import moment from "moment"
import { useTranslation } from 'react-i18next';
import 'moment/dist/locale/ar'; 
import { fetchWeather } from '../Slices/ApiSlice';
moment.locale("ar");





export default function MainLayout() {
    const result= useSelector(state =>state.weather);
    const dispatch = useDispatch();
    const { t, i18n } = useTranslation();
    const [temp,setTemp]=useState({
        number:null,
        min:null,
        max:null,
        description:"",
        icon:"",
    });
    const [dateAndTime,setDateAndTime]=useState("");
    const [language,setLanguage]=useState("ar");
    useEffect(() => {
        dispatch(fetchWeather())

       i18n.changeLanguage(language);
    }, [language])

    const handleLanguageClick=()=>{
        if (language==="ar") {
            setLanguage("en")
            i18n.changeLanguage("en");
            moment.locale("en");


            
        }
        else{
            setLanguage("ar")
            i18n.changeLanguage("ar");
            moment.locale("ar");


        }
        
        setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));

    }

    useEffect(() => {
        setDateAndTime(moment().format('MMMM Do YYYY, h:mm:ss a'));
        axios.get('https://api.openweathermap.org/data/2.5/weather?lat=26.8206&lon=30.8025&appid=f7834b4ca69607e47c13066096cf966f')
  .then(function (response) {
      
    // handle success
    console.log(response);
    const responseTemp=Math.round(response.data.main.temp-272.15)
   const min=Math.round(response.data.main.temp_min-272.15);
   const max=Math.round(response.data.main.temp_max-272.15);
   const description=response.data.weather[0].description;
   const icon=response.data.weather[0].icon;

   setTemp({number:responseTemp,max:max,min:min,description:description,icon:icon})

  })
  .catch(function (error) {
    // handle error
    console.log(error);
  })
 
    }, [])
   
    return (
        <>
          <div>
            
          <Container className="container-sn bg-primary">
              <div className="d-flex align-items-center justify-content-center" style={{height:"100vh"}}>
                <div style={{
                    background:"rgba(28 52 92 /36%)"
                     ,color:"white" 
                     ,padding:"10px"
                     ,borderRadius:"15px",
                     width:"60%"
                     }} dir={language==="ar"?'rtl':'ltr'}>
                    <div>
                        <div className="d-flex align-items-center justify-content-start" >
                            <h2 className="me-3" style={{fontSize:"70px"}}>{t("Egypt")}</h2>
                            <h5 className="me-3" style={{fontSize:"30px"}}>{dateAndTime}</h5>
                        </div>

                        <hr/>

                        <div>
                            <div style={{textAlign:"right"}} dir={language==="ar"?'rtl':'ltr'}>
                                <div style={{display:"flex"}}>
                                <h1 style={{fontSize:"200px"}}>{temp.number}</h1>
                                {/*todo:img */}
                                <img src={`https://openweathermap.org/img/wn/${temp.icon}@2x.png`} alt="photo" style={{width:"200px"}}/>
                                </div>
                                
                            </div>
                            <div dir={language==="ar"?'rtl':'ltr'}>
                            <h6 style={{fontSize:"30px"}}>{t(temp.description?.toLowerCase())}</h6>

                            </div>
                            <div className="d-flex justify-content-around align-items-center">
                                <h5 style={{fontSize:"30px"}}> {t("min")}:{temp.min}</h5>
                                <h5 style={{fontSize:"30px"}}>|</h5>
                                <h5 style={{fontSize:"30px"}}> {t("max")} :{temp.max}</h5>
                            </div>
                        </div>
                        <FaCloudSun  style={{fontSize:"200px"}}/>

                    </div>
                    <div>
                    <button onClick={handleLanguageClick}>
                     {language === "ar" ? "English" : "عربي"}
                </button> 
                 </div>
                </div>
                
                </div>
                
    </Container>

            </div>  
        </>
    )
}
