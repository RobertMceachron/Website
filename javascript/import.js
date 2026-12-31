
// About Text
const codeRepoAboutText = `
    <h1>Welcome to my Code Repository</h1>

    The Code Repository page is an alternative viewing experience to my <a href="https://github.com/RobertMceachron">Github</a> page, with the hopes of eventually moving all code here. Regarding my code, it is completely open source and free to use in any capacity; just please cite your sources. No generative artificial intelligence has been used to code any of my projects, and all dependencies are cited in comments. If there is an issue with any of the software, please email me@robertmceachron.com
`

function codeRepoAbout() {
    document.getElementById('codeRepoText').innerHTML = codeRepoAboutText;   
}

// Default View
document.getElementById('codeRepoText').innerHTML = codeRepoAboutText;


//Angst VR Text
const codeRepoAngstText = `
    <p align="center">
        <img src="images/icons/angstvr.png" alt="Angst logo" style="max-width: 200px;">
    </p>

    <center> <h1> Angst VR </h1> </center>
    <b>Angst VR</b> AngstVR is an application that allows users to easily desensitize themselves to their biggest fears and phobias in an immersive virtual reality environment. Angst offers a set of features to change the environment and stimuli, while enabling licensed mental health professionals to virtually connect and monitor their client. The program is currently still in development. 
    <br><br>
`
function codeRepoAngst() {
    document.getElementById('codeRepoText').innerHTML = codeRepoAngstText;   
}


//Open Access VR Text
const codeRepoOVARRText = `
    <!--<p align="center">
        <img src="images/icons/bluepc.png" alt="Influxion logo" style="width: 200px;">
    </p> --!>
    <center> <h1> Open Access Virtual Reality Research </h1> </center>
    <b>Open Access Virtual Reality Research (OAVRR)</b> is a project dedicated to enhancing access to materials and toolkits surrounding psychological testing in immersive virtual environments. Intended for use in the Unity Engine, all the code is publicly available and coded in C#.  If you require any assistance or want to give suggestions, please feel free to reach out to me@robertmceachron.com

    <h2> Toolkits </h2>
    <h3> Gamma Entrainment </h3>
    The gamma entrainment toolkit includes a gamma entrainment script with four options: Object, Object Outline (Outer Edge), Object Outline (All Edges), and Full-Screen. All the entrainment scripts can be added to any object in Unity. Furthermore, the line thickness and Hertz (Hz) can be customized to allow for any array of entrainments. 
    <h3> Navigational & Movement Tracking </h3>
    The navigational and movement tracking toolkit includes a suite of tools used to track various movement-related variables, including (x,y,z) coordinates and headset rotation. All the variables automatically export to your desired format (CSV, or xlsx). 
    <h3> Eye-Tracking </h3>
    The eye-tracking module contains scripts involving gaze (eye position and orientation) relative to the headset, gaze relative to the virtual environment, pupil diameter and position, and eye openness. All the aforementioned variables can be automatically saved and exported to a CSV or xlsx file. Furthermore, gaze relative to the virtual environment can be tracked relative to certain objects and allows for a “heatmap” playback where the most looked at objects have warmer colors. 
    <h2> Additional Information </h2>
    <h3> File Structure </h3>
    <ul>
        <li> <b>Assets</b> - Includes any necessary files to use the pre-made simulations. These can also be used freely in any of your simulations. </li>
        <li> <b>Showcases</b> - Includes scene files that showcase each of the toolkits. Use this is to try out each module and can be a great debugging tool to see if your hardware is compatible. </li>
        <li> <b>Toolkits</b> - Contains all individual toolkits, which contain all files required to add them to your project. If you are using OAVRR to add a module/feature to your project, these are the files you will want to use. </li>
        <li> <b>Simulations</b> - Includes fully coded simulations ready for use in psychological research. </li>
    </ul>

    OAVRR<br>
    ├── Assets<br>
    ├── Showcases<br>
    ├── Toolkits<br>
    │   ├── Gamma Entrainment<br>
    │   ├── Nav/Movement Tracking<br>
    │   └── Eye Tracking<br>
    └── Simulations<br>
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;└── Simple Gamma Entrainment<br>

    <h3> Compatibility </h3>
    OAVRR was designed with Unity version 6000.6.2f1 in mind, although much of the code is likely compatible with newer versions of the editor. Furthermore, the VIVE OpenXR Plugin v2.5.1 was used to connect with the VIVE Focus 3 Eye Tracker. 
    <br><br> 

    <table>
        <tr> 
            <td><b>Headset</b></td>
            <td><b>Gamma</b></td>
            <td><b>Nav/Movement</b></td>
            <td><b>Eye Tracking</b></td>
        </tr>
        <tr>
            <td>Meta Quest 3</td>
            <td>❔</td>
            <td>❔</td>
            <td>❌</td>
        </tr>
        <tr>
            <td>Meta Quest 2</td>
            <td>❔</td>
            <td>❔</td>
            <td>❌</td>
        </tr>
        <tr>
            <td>VIVE Focus 3</td>
            <td>✅</td>
            <td>✅</td>
            <td>✅*</td>
        </tr>
    </table>

    <b>Note</b>: Anything with an asterisk (\*) has specifications <br>
`

function codeRepoOAVRR() {
    document.getElementById('codeRepoText').innerHTML = codeRepoOVARRText;   
}


// Influxion Menu
const codeRepoInfluxionText = `
    <p align="center">
        <img src="images/icons/influxion.png" alt="Influxion logo" style="width: 200px;">
    </p>

    <center> <h1> Influxion VR </h1> </center>
    <b>Influxion VR</b> is a virtual reality simulation aimed at recreating a realistic tsunami, while tracking player location, people saved, and other behavior-based data. Initially started in 2024, it was made for Unreal Engine 5.7 and is confirmed to work on the Quest 2 and 3 head-mounted displays. While Influxion VR includes code, it does not include any assets used, as they are not open sourced. Unfortunately, this includes the water behavior, which used Fluid Flux 3.0. The primary purpose of this code is for others to repurpose preexisting code or further analyze the project's methodology. A fully built EXE with assets included is available upon request only to fellow researchers.
    <br><br>

    <h2> File Structure </h2>
    Inlfuxion<br>
    ├── Blueprints<br>
    └── Maps
    <br><br>
    If you are most interested in simply viewing the files, then I recommend using a <a href="https://blueprintue.com/">website</a> to visualize the Unreal Engine blueprint scripts. Viewing can be done by copying the text contained within each file, then manually pasting it into your viewer of choice. Alternatively, one can copy the text within each file and then paste it into a blueprints visual scripting tab within Unreal Engine 5.7. Then the scripts (with some work) can be used in your own UE project.
    <br>
    
    <h2> Final Product</h2>
    If you are interested in seeing what the project looks like fully built, you can view it <a href="https://www.youtube.com/watch?v=6jck_tY7G7E">here</a>. Alternatively, the photos below showcase what participants would see.

    <br><br>
    <p align="center">
    <img src="images/influxion/tutorial.png" alt="Tutorial Level" style="width: 100%"><br> 
    <img src="images/influxion/building_1.png" alt="Building View 1" style="width: 100%"><br>
    <img src="images/influxion/tsunami_tree.png" alt="Tsunami Incoming" style="width: 100%"><br> 
    </p>
`

function codeRepoInfluxion() {
    document.getElementById('codeRepoText').innerHTML = codeRepoInfluxionText;   
}

// Arduino Hz Checker
const codeRepoHzText = `
    <br><br>Currently in development. Please check back when published!<br><br>
`

function codeRepoHz() {
    document.getElementById('codeRepoText').innerHTML = codeRepoHzText;   
}

// Website
const codeWebsiteText = `
    <p align="center">
        <img src="images/logo.png" alt="Website Logo" style="width: 200px;">
    </p>

    <center> <h1> Personal CV Website </h1> </center>
    My personal CV is what you are currently using to read this! I'm a big fan of older computer software, and thus my website is themed after Windows 98. Everything has been coded in HTML, CSS, and JavaScript, with no external scripts, fonts, or resources. Some icons are property of Microsoft from Windows 98.
    <br><br>
`

function codeWebsite() {
    document.getElementById('codeRepoText').innerHTML = codeWebsiteText;   
}