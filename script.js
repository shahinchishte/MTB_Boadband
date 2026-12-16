// MTB Broadband Language Switcher and Scripts

document.addEventListener('DOMContentLoaded', function() {
    const langToggle = document.getElementById('langToggle');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    const heroText = document.querySelector('.hero-text');
    const heroText2 = document.querySelector('.hero-text p');
    const heroText2 = document.querySelector('.hero-text p');

    // Translation dictionary - English is default
    const dict = {
        'en': {
            'navHome': 'Home',
            'navServices': 'Services',
            'navPackages': 'Packages',
            'navSME': 'SME',
            'navContact': 'Contact',
            'contactUs': 'Self Care',
            'heroTitle': 'Fast and Stable Broadband',
            'heroDesc': 'Easy setup, machine-like support, and wide coverage everywhere. Enjoy fast and stable broadband.',
            'heroBtn': 'View Packages',
            'servicesTitle': 'Our Services',
            'servicesDesc': 'Complete internet solutions',
            'svcFTTH': 'FTTH Fiber',
            'svcFTTHDesc': 'Fiber internet directly to your home via optical fiber line',
            'svcUptime': '99.9% Uptime',
            'svcUptimeDesc': 'Safe and reliable connection',
            'svcSupport': '24/7 Support',
            'svcSupportDesc': '24/7 support in Bengali and English',
            'svcSpeed': 'High Speed',
            'svcSpeedDesc': 'Speed from 10 Mbps to 1 Gigabit',
            'packagesTitle': 'Internet Packages',
            'packagesDesc': 'Choose the right package for you',
            'pkgBasic': 'Basic',
            'pkgStandard': 'Standard',
            'pkgPremium': 'Premium',
            'feature10Mbps': '10 Mbps speed',
            'featureUnlimited': 'Unlimited data',
            'featureFreeModem': 'Free modem',
            'featureSupport': '24/7 support',
            'featureUnlimited2': 'Unlimited data',
            'featureFiber2': 'Fiber connection',
            'featureWiFi': 'WiFi router included',
            'featurePriority': 'Priority support',
            'featureUnlimited3': 'Unlimited data',
            'featureGaming': 'Gaming optimized',
            'featureDedicated': 'Dedicated IP',
            'featureInstallation': 'Free installation',
            'packageSelect': 'Choose',
            'aboutTitle': 'Serving since 2006',
            'aboutDesc': "MTB Broadband is Bangladesh's leading internet service provider. Our mission is to bring affordable, fast and stable internet to every Bangladeshi household.",
            'aboutMission': 'Our 50+ professional technical team in Bangladesh is committed to solving your internet problems.',
            'statCustomers': '450+',
            'statBusiness': 'business customers',
            'statYears': '10+',
            'statUptime': '99.9%',
            'coverageTitle': 'Coverage Area',
            'coverageDesc': 'Wide coverage across Bangladesh',
            'testimonialsTitle': 'What our customers say',
            'testimonialsDesc': 'Our customers say',
            'testimonial1': '"MTB Broadband completely changed my internet experience. Amazing speed and very helpful support team."',
            'testimonial2': '"24/7 support is amazing. Got good speed even in the village. Highly recommend MTB Broadband."',
            'testimonial3': '"Installation process was easy. 100 Mbps speed works perfectly at the factory."',
            'footerDesc': 'Serving since 2006 as Bangladesh\'s leading broadband service provider. Fast, reliable, affordable internet solutions for homes and businesses.',
            'footerLinks': 'Quick Links',
            'footerInfo': 'Contact Info',
            'footerPhone': 'Phone: +880 1712 345678',
            'footerEmail': 'Email: sales@mtbbroadband.com',
            'footerAddress': 'Dhaka, Bangladesh',
            'footerCopyright': '© 2026 MTB Broadband. All rights reserved.'
        },
        'bn': {
            'navHome': 'হোম',
            'navServices': 'সার্ভিসেস',
            'navPackages': 'প্যাকেজেস',
            'navSME': 'SME',
            'navContact': 'যোগাযোগ',
            'contactUs': 'সেলফ কেয়ার',
            'heroTitle': 'দ্রুত এবং স্থিতিশীল ব্রডব্যান্ড',
            'heroDesc': 'বাংলাদেশের প্রথম পছন্দ rapide internet provider',
            'heroBtn': 'প্যাকেজ দেখুন',
            'servicesTitle': 'আমাদের সার্ভিসেস',
            'servicesDesc': 'সম্পূর্ণ ইন্টারনেট সমাধান',
            'svcFTTH': 'FTTH ফাইবার',
            'svcFTTHDesc': 'সম্পূর্ণ ফাইবার লাইন দিয়ে সরাসরি বাড়ির দিকে ইন্টারনেট সংযোগ',
            'svcUptime': '৭৯.৯% উপটাইম',
            'svcUptimeDesc': 'নিরাপদ এবং নির্ভরযোগ্য সংযোগ',
            'svcSupport': '২৪/৭ সহায়তা',
            'svcSupportDesc': 'বাংলা ও ইংরেজিয়ে ২৪/৭ সাপোর্ট',
            'svcSpeed': 'উচ্চ গতি',
            'svcSpeedDesc': '১০ Mbps থেকে ১ গিগাবিট পর্যন্ত গতি',
            'packagesTitle': 'ইন্টারনেট প্যাকেজেস',
            'packagesDesc': 'আপনার জন্য সঠিক প্যাকেজ নির্বাচন করুন',
            'pkgBasic': 'বেসিক',
            'pkgStandard': 'স্ট্যান্ডার্ড',
            'pkgPremium': 'প্রিমিয়াম',
            'feature10Mbps': '১০ Mbps গতি',
            'featureUnlimited': 'অনরুপরি ডেটা',
            'featureFreeModem': 'মোডেম ফ্রি',
            'featureSupport': '২৪/৭ সহায়তা',
            'featureUnlimited2': 'অনরুপরি ডেটা',
            'featureFiber2': 'ফাইবার কানেকশন',
            'featureWiFi': 'ওয়াইফাই রাউটার সহযোগী',
            'featurePriority': 'প্রায়োরিটি সাপোর্ট',
            'featureUnlimited3': 'অনরুপরি ডেটা',
            'featureGaming': 'গেমিং অপ্টিমাইজড',
            'featureDedicated': 'ডেডিকেটেড IP',
            'featureInstallation': 'ফ্রি ইনস্টলেশন',
            'packageSelect': 'চয়ন করুন',
            'aboutTitle': '২০০৬ সাল থেকে সেবায়',
            'aboutDesc': '২০০৬ সাল থেকে বাংলাদেশের অগ্রগামী ইন্টারনেট সার্ভিস প্রদানকারী। আমাদের মিশন হলো সবার জন্য সাশ্রয়ী, দ্রুত এবং স্থিতিশীল ইন্টারনেট উপকাটা বজায় রাখা',
            'aboutMission': 'আমাদের ৫০+ পেশাদার টেকনিক্যাল টিম বাংলাদেশে আপনার ইন্টারনেট সমস্যা সমাধান করতে প্রতিশ্রুতিবদ্ধ',
            'statCustomers': '৪৫০+',
            'statBusiness': 'ব্যবসা গ্রাহক',
            'statYears': '১০+',
            'statUptime': '৯৯.৯%',
            'coverageTitle': 'কভারেজ এলাকা',
            'coverageDesc': 'বাংলাদেশ জুড়ে বিস্তৃত কভারেজ',
            'testimonialsTitle': 'ক্লায়েন্ট টেস্টিমনিয়াল',
            'testimonialsDesc': 'আমাদের গ্রাহকরা কী বলছেন',
            'testimonial1': '"MTB Broadband দিয়ে ইন্টারনেট অভিজ্ঞতা সম্পূর্ণ বদলে গেছে। গতি অসাধারণ এবং সাপোর্ট টিম খুব সহায়ক"',
            'testimonial2': '"২৪/৭ সহায়তা অসাধারণ। গ্রামে যদি গত দ্রুত ইন্টারনেট হয়। আমি MTB Broadband-কে প্রস্তুত করি"',
            'testimonial3': '"ইন্সটালেশন প্রক্রিয়া সহজ ছিল। কারখানায় ১০০ Mbps গতি পুরোপুরি কাজ করছে"',
            'footerDesc': '২০০৬ সাল থেকে বাংলাদেশের অগ্রগামী ব্রোডব্যান্ড সেবা প্রদানকারী। দ্রুত, নির্ভরযোগ্য এবং সাশ্রয়ী ইন্টারনেট সমাধান বাড়ি ও ব্যবসার জন্য',
            'footerLinks': 'দ্রুত লিংক',
            'footerInfo': 'যোগাযোগ তথ্য',
            'footerPhone': 'ফোন: +৪৪০ ১৭১২ ৩৪৫৬৭৮',
            'footerEmail': 'ইমেইল: sales@mtbbroadband.com',
            'footerAddress': 'ঢাকা, বাংলাদেশ',
            'footerCopyright': '© 2026 MTB Broadband. সর্বস্বত্ব সংরক্ষিত।'
        }
    };

    let currentLang = localStorage.getItem('mtb_lang') || 'en';

    function setLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('mtb_lang', lang);
        if (langToggle) {
            langToggle.textContent = lang === 'en' ? 'EN / BN' : 'BN / EN';
        }
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[lang] && dict[lang][key]) {
                el.textContent = dict[lang][key];
            }
        }
    }

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            setLanguage(currentLang === 'en' ? 'bn' : 'en');
        });
    }

    setLanguage(currentLang);

    // Scroll reveal
    const rvEls = document.querySelectorAll('.rv');
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('in');
            }
        });
    }, { threshold: 0.1 });
    rvEls.forEach(el => obs.observe(el));
}