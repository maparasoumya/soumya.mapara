import './Home.css'
import React from 'react';
import profilePic from '../assets/profile.jpeg';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <>
            <Navbar />
            <p className="intro-text">
                I'm <span className="highlight">Soumya Mapara</span>, Student at <br />
                <span className="highlight underline">Symbiosis Institute of Technology</span>.
            </p>

            <img src={profilePic} alt='Profile' />

            <hr className="section-divider" />

            <div className='achievements'>
                <h1>Achievements</h1>
            </div>

            <ul>
                <li>100+ LeetCode questions solved</li>
                <li>4 star in C++ and Python on HackerRank</li>
                <li>Completed MySQL Course With Python on Coursera</li>
            </ul>

            <hr className="section-divider" />

            <div className='projects-section'>
                <h1>Projects</h1>
            </div>

            <ul className="projects-list">
                <li>Project1</li>
                <li>Project3</li>
                <li>Project5</li>
                <li>Project7</li>
            </ul>
             <hr className="section-divider" />
<Footer />
        </>
    );
};

export default Home;
