
const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');


allSideMenu.forEach(item => {
	item.addEventListener('click', function () {
		allSideMenu.forEach(i => i.parentElement.classList.remove('active'));
		this.parentElement.classList.add('active');
	});
});

const menuBar = document.querySelector('#content nav .bx.bx-menu');
const sidebar = document.getElementById('sidebar');

const profile = document.querySelector(".sidebar-profile");
function toggleProfile() {
	if (sidebar.classList.contains('hide')) {
		profile.style.display = 'none';
	} else {
		profile.style.display = 'block';
	}
}

menuBar.addEventListener('click', () => {
	sidebar.classList.toggle('hide');
	toggleProfile();
});


const searchButton = document.querySelector('#content nav form .form-input button');
const searchButtonIcon = document.querySelector('#content nav form .form-input button .bx');
const searchForm = document.querySelector('#content nav form');

searchButton.addEventListener('click', function (e) {
	if (window.innerWidth < 576) {
		e.preventDefault();
		searchForm.classList.toggle('show');
		if (searchForm.classList.contains('show')) {
			searchButtonIcon.classList.replace('bx-search', 'bx-x');
		} else {
			searchButtonIcon.classList.replace('bx-x', 'bx-search');
		}
	}
})

if (window.innerWidth < 768) {
	sidebar.classList.add('hide');
} else if (window.innerWidth > 576) {
	searchButtonIcon.classList.replace('bx-x', 'bx-search');
	searchForm.classList.remove('show');
}

window.addEventListener('resize', function () {
	if (this.innerWidth > 576) {
		searchButtonIcon.classList.replace('bx-x', 'bx-search');
		searchForm.classList.remove('show');
	}
})


// DARK MODE
const switchMode = document.getElementById('switch-mode');


switchMode.addEventListener('change', function () {
	document.body.classList.toggle('dark', this.checked);
});

const menuall = document.querySelectorAll('.side-menu li');

menuall.forEach(item => {
	item.addEventListener('click', function () {
		sidebar.classList.remove('hide');
		toggleProfile();
	});
});

const submenuParents = document.querySelectorAll('.has-submenu > a');
submenuParents.forEach(menu => {
	menu.addEventListener('click', function (e) {
		e.preventDefault();
		const parent = this.parentElement;
		document.querySelectorAll('.has-submenu').forEach(item => {
			if (item !== parent) item.classList.remove('open');
		});
		parent.classList.toggle('open');
	});
});


const profileBtn = document.querySelector('nav .profile');
const profileDropdown = document.querySelector('.profile-dropdown');

profileBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    profileDropdown.classList.toggle('show');
	notificationDropdown.classList.remove('show')
});

document.addEventListener('click', () => {
    profileDropdown.classList.remove('show');
});
profileDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
});



const notificationBtn = document.querySelector('nav .notification');
const notificationDropdown = document.querySelector('.notification-dropdown');
notificationBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();

    notificationDropdown.classList.toggle('show');
    profileDropdown.classList.remove('show');
});

document.addEventListener('click', () => {
    notificationDropdown.classList.remove('show');
});
notificationDropdown.addEventListener('click', (e) => {
    e.stopPropagation();
});


function formatText(cmd) {
    document.execCommand(cmd, false, null);
}

function addEmoji() {
    document.execCommand("insertText", false, "😊");
}

// Image upload
document.getElementById("imgUpload").addEventListener("change", function () {
    const preview = document.getElementById("imagePreview");
    preview.innerHTML = "";

    const file = this.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const img = document.createElement("img");
        img.src = e.target.result;
        preview.appendChild(img);
    };
    reader.readAsDataURL(file);
});

// File upload
document.getElementById("fileUpload").addEventListener("change", function () {
    const preview = document.getElementById("filePreview");
    preview.innerHTML = "";

    const file = this.files[0];
    if (!file) return;

    const div = document.createElement("div");
    div.textContent = "📎 " + file.name;
    preview.appendChild(div);
});


function copyRef(id) {
    const input = document.getElementById(id);
    input.select();
    input.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(input.value);
    alert("Referral link copied!");
}
