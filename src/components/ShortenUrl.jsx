import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  setOriginalUrl,
  setShortUrl
} from "../reducSlice/urlSlice";
import axios from 'axios';
import { toast } from 'react-toastify';


const ShortenUrl = () => {
  const dispatch = useDispatch();
  const {originalUrl , shortUrl}=useSelector((state)=>state.url)
   
  const handleGenerate = async ()=>{
    if(!originalUrl.trim()){
      toast.warning("please enter the url")
      return
    }
    const token = localStorage.getItem("token");
    try {
      const response = await axios.post("/shorten",{originalUrl},{
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
      console.log("Response:", response.data);

      dispatch(setShortUrl(response.data.shortUrl))
      toast.success(response.data.message)
    } catch (error) {
      console.log(error?.response?.data)
      toast.error(error.response?.data?.message)
    }
  }

  return (
    <div className='shorten_url'>
      <div className='shorten_url_container'>
        <div className='shorten_upper'>
          <p>Enter your long URL</p>
          <input type='text' placeholder='https://example.com' className='shortenurl_input' value={originalUrl} onChange={(e)=>dispatch(setOriginalUrl(e.target.value))}/>
          <button className='generate_btn' onClick={handleGenerate} >Generate Short URL</button>
        </div>
        <div className='shorten_lower'>
          <p>Your short URL</p>
          <p className='shortenurl_output'>{shortUrl}</p>
        </div>
      </div>
    </div>
  )
}

export default ShortenUrl
