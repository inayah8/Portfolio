// --- INISIALISASI LENIS (Smooth Scroll) ---
let lenis = null;
if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// --- MARQUEE SKILLS (gandakan isi supaya looping mulus) ---
document.querySelectorAll('.marquee-track').forEach(trackEl => {
    const originals = Array.from(trackEl.children);

    while (trackEl.scrollWidth < window.innerWidth * 1.5) {
        originals.forEach(item => {
            const clone = item.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            trackEl.appendChild(clone);
        });
    }

    Array.from(trackEl.children).forEach(item => {
        const clone = item.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        trackEl.appendChild(clone);
    });
});

// --- GSAP ---
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    // Sinkronkan Lenis dengan ScrollTrigger
    if (lenis) lenis.on('scroll', ScrollTrigger.update);

    // --- EXPERIENCE ---
    const expSection = document.querySelector('.experience-section');
    const expTrack = document.getElementById('expTrack');
    const expProgress = document.getElementById('expProgress');
    const getExpScroll = () => Math.max(0, expTrack.scrollWidth - window.innerWidth);

    const expMM = gsap.matchMedia();

    // Laptop/tablet: scroll ke bawah -> geser ke samping
    expMM.add('(min-width: 769px)', () => {
        gsap.to(expTrack, {
            x: () => -getExpScroll(),
            ease: 'none',
            scrollTrigger: {
                trigger: expSection,
                start: 'top top',
                end: () => '+=' + getExpScroll(),
                pin: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    expProgress.style.width = (self.progress * 100) + '%';
                }
            }
        });
    });

    // HP: daftar vertikal biasa, muncul pelan saat di-scroll
    expMM.add('(max-width: 768px)', () => {
        gsap.utils.toArray('.exp-intro, .exp-item, .exp-quote').forEach(el => {
            gsap.from(el, {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 88%',
                    toggleActions: 'play none none reverse'
                },
                y: 40,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out'
            });
        });
    });

    // Animasi Reveal Pop-up saat di-scroll (kecuali di dalam Experience)
    gsap.utils.toArray('.section-title, .about-text, .about-image-wrapper, .edu-wrapper, .org-content, .org-image, .pc, .marquee-group, .cert-row, .contact-info')
        .filter(elem => !elem.closest('.experience-section'))
        .forEach(elem => {
            gsap.from(elem, {
                scrollTrigger: {
                    trigger: elem,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out'
            });
        });

    // Parallax scroll foto Contact (desktop penuh, HP setengah)
    if (!prefersReducedMotion && document.getElementById('contactCollage')) {
        const mm = gsap.matchMedia();
        mm.add({ desktop: '(min-width: 993px)', mobile: '(max-width: 992px)' }, (ctx) => {
            const k = ctx.conditions.mobile ? 0.5 : 1;
            gsap.utils.toArray('.c-photo').forEach(photo => {
                const s = (parseFloat(photo.dataset.speed) || 40) * k;
                gsap.fromTo(photo, { y: s }, {
                    y: -s,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#contactCollage',
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true
                    }
                });
            });
        });
    }

    // Hitung ulang setelah semua gambar selesai dimuat
    window.addEventListener('load', () => ScrollTrigger.refresh());
}

// --- PROJECTS: CAROUSEL KARTU PORTRAIT + POP-UP DETAIL ---
// Ubah data proyek di sini (teks di bawah hanya contoh, ganti dengan milikmu).
// photos : 3-4 foto. Foto pertama dipakai di kartu carousel, semuanya tampil di pop-up.
//          Boleh ID foto Unsplash atau path gambar sendiri (mis. 'images/proyek1.jpg').
// desc   : daftar paragraf, tulis sepanjang yang kamu mau.
// github / drive : kosongkan ('') kalau tidak ada, tombolnya otomatis hilang.
const projects = [
    {
        // PROYEK 1
        title: 'Rancang Bangun Sistem Deteksi Kematangan Pisang Menggunakan Sensor TCS3200 dan Algoritma Random Forest untuk Estimasi Masa Simpan dan Prioritas Distribusi',
        type: 'Research and Development',
        desc: [
            'Proyek penelitian akademik sebagai syarat penyelesaian studi S1',
            '1. Mengumpulkan dan mengolah data warna RGB dari sensor TCS3200, serta melakukan pra-pemrosesan dan analisis data untuk mengidentifikasi pola karakteristik warna pada setiap tingkat kematangan pisang sebagai dataset klasifikasi.',
            '2. Membangun dan membandingkan model Machine Learning (Random Forest, SVM, dan KNN) untuk mengklasifikasikan tingkat kematangan pisang, serta mengevaluasi performa model menggunakan metrik klasifikasi untuk menentukan karakteristik dan kemampuan masing-masing algoritma.',
            '3. Menganalisis data masa simpan berdasarkan tingkat kematangan pisang untuk menghasilkan estimasi masa simpan serta menentukan prioritas distribusi menggunakan metode FEFO.',
        ],
        github: 'https://github.com/inayah8/Skripsi.git',
        drive: 'https://drive.google.com/drive/folders/1DhPZODXO195WjWbR-Xewi7iq-hYhyFkr?usp=sharing',
        photos: ['assets/skripsi.webp', 'assets/skripsi1.webp', 'assets/skripsi2.webp', 'assets/skripsi3.webp']
    },
    {
        // PROYEK 2
        title: 'Sales Data Analysis Using SQL & BigQuery',
        type: 'Data Analysis',
        desc: [
            'Case Study dari RevoU yang bertujuan untuk melatih kemampuan pengolahan data menggunakan SQL, penerapan filter, agregasi, pengelompokan data, serta penyusunan insight yang relevan dengan kebutuhan bisnis.',
            'Proyek ini mencakup tiga pertanyaan bisnis:',
            '1. Tahun dengan total penjualan tertinggi.',
            '2. Negara dengan penjualan Classic Cars tertinggi sepanjang 2004.',
            '3. Product line dengan jumlah barang terjual terbanyak selama September 2003-Maret 2004.',
        ],
        github: 'https://github.com/inayah8/Analisis-Data-Penjualan-Menggunakan-SQL-dan-Google-BigQuery.git',
        drive: 'https://drive.google.com/drive/folders/10_zrIxTQkTnrpitLCjLxsr2rXAULV2Ex?usp=sharing',
        photos: ['assets/revou.webp', 'assets/revou1.webp', 'assets/revou2.webp', 'assets/revou3.webp']
    },
    {
        // PROYEK 3
        title: 'Restaurant Sales Analysis by Maven Analytics Guided Project',
        type: 'Data Analysis',
        desc: [
            'Simulasi Proyek Restaurant Sales Analysis dengan dataset dari Maven Analytics Guided Project Menggunakan MySQL dan Excel.',
            'Tujuan:',
            '1. Menu mana yang harus dipromosikan?',
            '2. Kategori cuisine mana yang paling menguntungkan?',
            '3. Kapan jam sibuk sehingga perlu tambah staff?',
            '4. Bagaimana mengoptimalkan strategi menu untuk naikkan revenue?'
        ],
        github: 'https://github.com/inayah8/Restaurant-Sales-Analysis-by-Maven-Analytics-Guided-Project.git',
        photos: ['assets/maven.webp', 'assets/maven1.webp']
    },
    {
        // PROYEK 4
        title: 'Sistem Klasifikasi Lingkungan pada Tanaman Hidroponik',
        type: 'Machine Learning Application',
        desc: [
            'Proyek mata kuliah Fisika Komputasi.',
            'Proyek machine learning untuk mengklasifikasikan kesesuaian kondisi lingkungan bagi budidaya hidroponik berdasarkan parameter suhu, pH air, dan musim.',
            'Menggunakan algoritma Random Forest dengan Python, proyek ini mencakup pengolahan data, preprocessing, pelatihan model, dan evaluasi hasil klasifikasi. Hasil prediksi ditampilkan melalui antarmuka GUI berbasis Tkinter, dilengkapi rekomendasi jenis tanaman yang dapat dibudidayakan pada kondisi lingkungan yang sesuai.'
        ],
        github: 'https://github.com/inayah8/Sistem-Klasifikasi-Lingkungan-Hidroponik.git',
        photos: ['assets/hidroponik.webp', 'assets/hidroponik1.webp', 'assets/hidroponik2.webp']
    },
    {
        // PROYEK 5
        title: 'Global Retail Performance Dashboard',
        type: 'Data Visualization',
        desc: [
            'Project simulasi Analisis penjualan retail global dengan 1.000 transaksi di 10 negara, menggunakan Excel untuk analisis, dan dashboard interaktif untuk insight bisnis.',
            'Tahapan:',
            '1. Melakukan data enrichment menggunakan VLOOKUP.',
            '2. Menghitung metrik bisnis (Gross Sales, Net Sales, Profit, Margin).',
            '3. Membuat 5 Pivot Table untuk analisis multidimensi.',
            '4. Menyusun dashboard interaktif dengan insight bisnis yang actionable.'
        ],
        github: 'https://github.com/inayah8/Global-Retail-Performance-Dashboard-2024.git',
        photos: ['assets/global.webp', 'assets/global1.webp', 'assets/global2.webp']
    },
    {
        // PROYEK 6
        title: 'Sistem Monitoring Ketinggian Air Berbasis ESP32 dan Sensor Ultrasonik dengan Notifikasi Real-Time Melalui Telegram',
        type: 'IoT Development',
        desc: [
            'Proyek mata kuliah Microprocessor dan Microcontroller.',
            'Proyek ini berfokus pada pengembangan sistem monitoring ketinggian air otomatis menggunakan ESP32 dan sensor ultrasonik HC-SR04, dengan tujuan untuk mempermudah pengamatan kondisi air melalui pengukuran sensor dan notifikasi jarak jauh.',
            'Sistem mengumpulkan data hasil pengukuran sensor, kemudian memproses dan mengonversinya menjadi informasi ketinggian air yang dapat dipantau secara real-time. Data tersebut juga digunakan untuk menganalisis kondisi ketinggian air sebagai dasar pemantauan dan pengiriman notifikasi otomatis melalui Telegram.'
        ],
        drive: 'https://drive.google.com/drive/folders/1RF2nW2wl8egK8rLV1IzTHk_J_ciZ1cxd?usp=sharing',
        photos: ['assets/iot.webp', 'assets/iot1.webp', 'assets/iot2.webp']
    },
    {
        // PROYEK 7
        title: 'Data Entry Sales Transaction',
        type: 'Data Entry',
        desc: [
            'Project simulasi Data Entry menggunakan Microsoft Excel yang mengolah 100 data transaksi penjualan. Data raw diproses dan validasi agar lebih konsisten dan siap digunakan.',
            'Tahapan:',
            '1. Melakukan input data transaksi dari raw data ke dalam format tabel yang terstruktur.',
            '2. Memastikan data memiliki format dan penulisan yang konsisten.',
            '3. Menghitung nilai total transaksi.',
            '4. Membuat ringkasan data transaksi menggunakan Microsoft Excel.'
        ],
        github: 'https://github.com/inayah8/Data-Entry-Sales-Transaction-.git',
        photos: ['assets/entry.webp', 'assets/entry1.webp', 'assets/entry2.webp']
    },
    {
        // PROYEK 8
        title: 'Sistem Cerdas Kualitas Udara & Rekomendasi Aktivitas Luar Ruangan',
        type: 'Web Development',
        desc: [
            'Proyek mata kuliah Sistem Cerdas.',
            'Membuat website yang menggunakan machine learning untuk menganalisis data kualitas udara (misalnya, PM2.5, suhu) dari sensor IoT atau dataset publik, juga memberikan saran apakah aman untuk aktivitas luar seperti olahraga atau nongkrong.',
            'Tujuan:',
            '1. Membangun dan mengevaluasi model klasifikasi kualitas udara menggunakan algoritma Random Forest, yang difokuskan pada tiga lokasi utama Universitas Airlangga: Kampus A, B, dan C.',
            '2. Merancang dan mengimplementasikan sebuah aplikasi web interaktif berbasis Streamlit yang mampu menyajikan informasi kualitas udara secara visual dan memberikan rekomendasi aktivitas luar ruangan yang aman dan sehat.'
        ],
        website: 'https://udara-unair.streamlit.app/',
        github: 'https://github.com/inayah8/Udara-Fix.git',
        photos: ['assets/web.webp', 'assets/web1.webp', 'assets/web2.webp']
    },
    {
        // PROYEK 9
        title: 'Integrasi Sistem Pra-Pemrosesan Citra untuk Analisis Suhu Surabaya',
        type: 'Web Development',
        desc: [
            'Proyek mata kuliah Pengolahan Citra Digital.',
            'Projek studi mengenai suhu lingkungan di Surabaya dengan menggabungkan data deret waktu dan gambar digital. Fenomena Urban Heat Island (UHI) di kota-kota besar seperti Surabaya menyebabkan suhu udara dan permukaan kota lebih tinggi dibandingkan dengan area sekelilingnya, yang berimplikasi pada kenyamanan, penggunaan energi, dan kesehatan masyarakat. Untuk menganalisis variasi suhu ini, penelitian ini menggunakan metode yang mengkombinasikan analisis numerik dan visual.',
            'Website ini berbasis Streamlit untuk memproses citra termal menjadi peta suhu yang lebih bersih dan terkalibrasi. Fitur utamanya meliputi denoising (Median Filter) dan peningkatan kontras (CLAHE) untuk memperjelas detail gambar, pengaturan colormap untuk visualisasi suhu, serta kalibrasi dua titik guna mengoreksi akurasi pembacaan sensor berdasarkan referensi suhu ambient, KOP, dan aspal.'
        ],
        website: 'https://pra-pemrosesan-suhu-surabaya.streamlit.app/',
        github: 'https://github.com/inayah8/Pra-Pemrosesan-Suhu.git',
        photos: ['assets/suhu.webp', 'assets/suhu3.webp', 'assets/suhu1.webp', 'assets/suhu2.webp']
    }
];

const imgSrc = (value, width, height) =>
    /^(https?:|\.|\/)|\.(jpe?g|png|webp|gif)$/i.test(value)
        ? value
        : `https://images.unsplash.com/photo-${value}?q=75&w=${width}${height ? '&h=' + height : ''}&auto=format&fit=crop`;

const pcStage = document.getElementById('pcStage');
const pcInfo = document.getElementById('pcInfo');
const pcCount = document.getElementById('pcCount');
const pcMeta = document.getElementById('pcMeta');
const pcTitle = document.getElementById('pcTitle');
const pcProgress = document.getElementById('pcProgress');
const pcDetailBtn = document.getElementById('pcDetailBtn');

let pcIndex = 0;
let pcTimer = null;
let pcStartX = null;
let pcDragged = false;

// Buat kartu foto (gambar baru dimuat saat sudah dekat dengan posisi tengah, supaya ringan)
const pcCards = projects.map((project, i) => {
    const card = document.createElement('div');
    card.className = 'pc-card';
    const img = document.createElement('img');
    img.alt = project.title;
    img.draggable = false;
    img.decoding = 'async';
    img.dataset.src = imgSrc(project.photos[0], 1400);
    card.appendChild(img);

    card.addEventListener('click', () => {
        if (pcDragged) return;
        if (i === pcIndex) {
            openProject(i);   // foto utama: buka detail proyek
        } else {
            pcGo(i);          // cuplikan di kanan: geser ke proyek itu
        }
    });

    pcStage.appendChild(card);
    return card;
});

function pcLoadImage(card) {
    const img = card.firstElementChild;
    if (img && !img.src && img.dataset.src) img.src = img.dataset.src;
}

// Atur posisi kartu lewat class (animasinya ditangani CSS)
function pcLayout() {
    const total = pcCards.length;

    pcCards.forEach((card, i) => {
        let offset = i - pcIndex;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        let state;
        if (offset === 0) state = 'is-active';
        else if (offset === 1) state = 'is-next';
        else if (offset === -1) state = 'is-prev';
        else state = offset < 0 ? 'is-far-left' : 'is-far-right';

        card.className = 'pc-card ' + state;

        const abs = Math.abs(offset);
        if (abs <= 1) {
            pcLoadImage(card);
        } else if (abs === 2) {
            setTimeout(() => pcLoadImage(card), 700);
        }
    });

    pcProgress.style.width = ((pcIndex + 1) / total * 100) + '%';
}

// Judul: satu baris, ukuran huruf menyesuaikan panjang judul (tata letak lain tidak berubah)
function pcFitTitle() {
    let size = window.innerWidth < 769 ? 22 : 28;
    pcTitle.style.fontSize = size + 'px';
    while (pcTitle.scrollWidth > pcTitle.clientWidth && size > 13) {
        size -= 1;
        pcTitle.style.fontSize = size + 'px';
    }
}

// Nomor, kategori, dan judul proyek
function pcRenderInfo(instant) {
    pcCount.textContent = `${String(pcIndex + 1).padStart(2, '0')} / ${projects.length}`;

    const apply = () => {
        const p = projects[pcIndex];
        pcMeta.textContent = p.type;
        pcTitle.textContent = p.title;
        pcFitTitle();
        pcInfo.classList.remove('is-changing');
    };

    clearTimeout(pcTimer);
    if (instant) {
        apply();
    } else {
        pcInfo.classList.add('is-changing');
        pcTimer = setTimeout(apply, 180);
    }
}

function pcGo(index) {
    pcIndex = (index + projects.length) % projects.length;
    pcLayout();
    pcRenderInfo(false);
}

// Tombol panah
document.querySelector('.pc-prev').addEventListener('click', () => pcGo(pcIndex - 1));
document.querySelector('.pc-next').addEventListener('click', () => pcGo(pcIndex + 1));

// Keyboard
pcStage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') pcGo(pcIndex - 1);
    if (e.key === 'ArrowRight') pcGo(pcIndex + 1);
    if (e.key === 'Enter') openProject(pcIndex);
});

// Geser dengan mouse atau jari
pcStage.addEventListener('pointerdown', (e) => {
    pcStartX = e.clientX;
    pcDragged = false;
});
pcStage.addEventListener('pointerup', (e) => {
    if (pcStartX === null) return;
    const dx = e.clientX - pcStartX;
    pcStartX = null;
    if (Math.abs(dx) > 50) {
        pcDragged = true;
        pcGo(pcIndex + (dx < 0 ? 1 : -1));
        setTimeout(() => { pcDragged = false; }, 50);
    }
});
pcStage.addEventListener('pointercancel', () => { pcStartX = null; });

// Ukuran judul dihitung ulang saat layar berubah atau font selesai dimuat
let pcResizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(pcResizeTimer);
    pcResizeTimer = setTimeout(pcFitTitle, 120);
});
if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(pcFitTitle);
}

// --- POP-UP DETAIL PROYEK ---
const pm = document.getElementById('projectModal');
const pmDialog = document.getElementById('pmDialog');
const pmMain = document.getElementById('pmMain');
const pmThumbs = document.getElementById('pmThumbs');
const pmType = document.getElementById('pmType');
const pmTitle = document.getElementById('pmTitle');
const pmDesc = document.getElementById('pmDesc');
const pmGithub = document.getElementById('pmGithub');
const pmDrive = document.getElementById('pmDrive');
const pmWebsite = document.getElementById('pmWebsite');
const pmClose = document.getElementById('pmClose');
let pmLastFocus = null;

function openProject(index) {
    const p = projects[index];

    pmType.textContent = p.type;
    pmTitle.textContent = p.title;

    pmDesc.innerHTML = '';
    (Array.isArray(p.desc) ? p.desc : [p.desc]).forEach(text => {
        const para = document.createElement('p');
        para.textContent = text;
        pmDesc.appendChild(para);
    });

    pmGithub.hidden = !p.github;
    pmGithub.href = p.github || '#';
    pmDrive.hidden = !p.drive;
    pmDrive.href = p.drive || '#';
    pmWebsite.hidden = !p.website;
    pmWebsite.href = p.website || '#';

    // Galeri: foto besar + thumbnail (dimuat hanya saat pop-up dibuka)
    const photos = (p.photos || []).slice(0, 4);
    pmThumbs.innerHTML = '';

    const showPhoto = (n) => {
        pmMain.src = imgSrc(photos[n], 1200);
        pmMain.alt = `${p.title}, foto ${n + 1}`;
        Array.from(pmThumbs.children).forEach((btn, k) => btn.classList.toggle('active', k === n));
    };

    photos.forEach((photo, n) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'pm-thumb';
        btn.setAttribute('aria-label', `Lihat foto ${n + 1}`);
        btn.innerHTML = `<img src="${imgSrc(photo, 240, 180)}" alt="" loading="lazy" decoding="async">`;
        btn.addEventListener('click', () => showPhoto(n));
        pmThumbs.appendChild(btn);
    });
    if (photos.length) showPhoto(0);

    pmDialog.scrollTop = 0;
    pmLastFocus = document.activeElement;
    pm.classList.add('open');
    pm.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
    pmClose.focus({ preventScroll: true });
}

function closeProject() {
    pm.classList.remove('open');
    pm.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lenis) lenis.start();
    if (pmLastFocus) pmLastFocus.focus({ preventScroll: true });
}

pcDetailBtn.addEventListener('click', () => openProject(pcIndex));
pmClose.addEventListener('click', closeProject);
document.getElementById('pmBackdrop').addEventListener('click', closeProject);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && pm.classList.contains('open')) closeProject();
});

// Jalankan
pcLayout();
pcRenderInfo(true);

// --- CONTACT: Foto Lengkung ---
const collage = document.getElementById('contactCollage');
const cPhotos = document.querySelectorAll('.c-photo');
const mainPhoto = document.querySelector('.c-main');

if (collage && cPhotos.length) {
    // Foto muncul pelan saat terlihat
    const photoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                photoObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    cPhotos.forEach(p => photoObserver.observe(p));

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    // Laptop/PC: foto dan badge bergeser halus mengikuti mouse
    if (canHover && !prefersReducedMotion) {
        const items = Array.from(collage.querySelectorAll('.c-inner')).map(el => ({
            el,
            depth: parseFloat(el.dataset.depth) || 0.03,
            x: 0, y: 0, tx: 0, ty: 0
        }));

        let collageVisible = false;
        new IntersectionObserver((entries) => {
            collageVisible = entries[0].isIntersecting;
        }).observe(collage);

        collage.addEventListener('mousemove', (e) => {
            const r = collage.getBoundingClientRect();
            const nx = (e.clientX - r.left) / r.width - 0.5;
            const ny = (e.clientY - r.top) / r.height - 0.5;
            items.forEach(o => {
                o.tx = -nx * o.depth * r.width;
                o.ty = -ny * o.depth * r.height;
            });
        });

        collage.addEventListener('mouseleave', () => {
            items.forEach(o => { o.tx = 0; o.ty = 0; });
        });

        (function loop() {
            if (collageVisible) {
                items.forEach(o => {
                    o.x += (o.tx - o.x) * 0.08;
                    o.y += (o.ty - o.y) * 0.08;
                    o.el.style.transform = `translate3d(${o.x}px, ${o.y}px, 0)`;
                });
            }
            requestAnimationFrame(loop);
        })();
    }

    // HP/layar sentuh: foto jadi jelas saat terlihat di layar, atau saat disentuh
    if (!canHover && mainPhoto) {
        new IntersectionObserver((entries) => {
            entries.forEach(entry => mainPhoto.classList.toggle('is-clear', entry.isIntersecting));
        }, { threshold: 0.6 }).observe(mainPhoto);

        mainPhoto.addEventListener('touchstart', () => {
            mainPhoto.classList.toggle('is-clear');
        }, { passive: true });
    }
}

// Tombol salin (email dan link website)
document.querySelectorAll('.copy-btn').forEach(btn => {
    const originalLabel = btn.textContent;

    btn.addEventListener('click', async () => {
        const text = btn.dataset.copy === 'page'
            ? window.location.href.split('#')[0]
            : btn.dataset.copy;

        try {
            await navigator.clipboard.writeText(text);
        } catch (err) {
            const temp = document.createElement('textarea');
            temp.value = text;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            temp.remove();
        }

        btn.textContent = 'Tersalin!';
        btn.classList.add('copied');
        setTimeout(() => {
            btn.textContent = originalLabel;
            btn.classList.remove('copied');
        }, 2000);
    });
});

// --- MOBILE NAVIGATION TOGGLE ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// --- CERTIFICATES: warna berubah saat ditekan atau ditahan ---
document.querySelectorAll('.cert-row').forEach(row => {
    let pressTimer;
    let releaseTimer;

    const show = () => {
        clearTimeout(releaseTimer);
        row.classList.add('is-pressed');
    };
    const hide = () => {
        clearTimeout(pressTimer);
        clearTimeout(releaseTimer);
        row.classList.remove('is-pressed');
    };

    // Ditekan: warna muncul setelah jeda singkat (supaya tidak berkedip saat menggulir)
    row.addEventListener('pointerdown', () => {
        clearTimeout(releaseTimer);
        pressTimer = setTimeout(show, 80);
    });

    // Dilepas: warna tetap terlihat sebentar, lalu kembali
    row.addEventListener('pointerup', () => {
        clearTimeout(pressTimer);
        show();
        releaseTimer = setTimeout(hide, 220);
    });

    // Jari mulai menggulir halaman atau tekanan dibatalkan: langsung kembali
    row.addEventListener('pointercancel', hide);
    row.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse') hide();
    });
});

// --- Tombol yang scroll halus ke section lain ---
document.querySelectorAll('[data-scroll]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const target = document.querySelector(btn.dataset.scroll);
        if (!target) return;

        e.preventDefault();
        if (lenis) {
            lenis.scrollTo(target, { duration: 1.8 });
        } else {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
