// Initialize Icons
lucide.createIcons();

const projects = {
    sarpras: {
        name: "sarpras.html",
        code: `<span class="keyword">const</span> project = {<br>  name: <span class="string">"Sarpras SMK"</span>,<br>  tech: <span class="string">"HTML/CSS"</span><br>};`,
        img: "link-foto-sarpras.jpg",
        title: "Sarana Prasarana Platform",
        desc: "Sistem manajemen aset sekolah dengan desain responsif."
    },
    hosting: {
        name: "server-config.js",
        code: `<span class="keyword">class</span> Server {<br>  constructor() {<br>    <span class="keyword">this</span>.uptime = <span class="string">"99.9%"</span>;<br>  }<br>}`,
        img: "link-foto-hosting.jpg",
        title: "Cloud & Network Solutions",
        desc: "Optimasi server dan keamanan infrastruktur jaringan."
    }
};

function switchProject(key) {
    const data = projects[key];
    
    // Update UI
    document.getElementById('tab-name').innerHTML = `${data.name} <span>×</span>`;
    document.querySelector('.code-column pre code').innerHTML = data.code;
    document.querySelector('.project-img').src = data.img;
    document.querySelector('.details h2').innerText = data.title;
    document.querySelector('.details p').innerText = data.desc;

    // Update Sidebar Active
    document.querySelectorAll('.explorer li').forEach(li => li.classList.remove('active'));
    document.getElementById(`list-${key}`).classList.add('active');
}