/*
District and upazila names from https://github.com/iqbalhasandev/bangladesh-geo-json

MIT License

Copyright (c) 2026 Iqbal Hasan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

// Entries use [Bangla name, English name, optional children].
const BD_DISTRICTS_BY_DIVISION = {
  "Chattogram": [
    ["কুমিল্লা", "Comilla", [
      ["দেবিদ্বার","Debidwar"],
      ["বরুড়া","Barura"],
      ["ব্রাহ্মণপাড়া","Brahmanpara"],
      ["চান্দিনা","Chandina"],
      ["চৌদ্দগ্রাম","Chauddagram"],
      ["দাউদকান্দি","Daudkandi"],
      ["হোমনা","Homna"],
      ["লাকসাম","Laksam"],
      ["মুরাদনগর","Muradnagar"],
      ["নাঙ্গলকোট","Nangalkot"],
      ["কুমিল্লা সদর","Comilla Sadar"],
      ["মেঘনা","Meghna"],
      ["মনোহরগঞ্জ","Monohargonj"],
      ["সদর দক্ষিণ","Sadarsouth"],
      ["তিতাস","Titas"],
      ["বুড়িচং","Burichang"],
      ["লালমাই","Lalmai"]
    ]],
    ["ফেনী", "Feni", [
      ["ছাগলনাইয়া","Chhagalnaiya"],
      ["ফেনী সদর","Feni Sadar"],
      ["সোনাগাজী","Sonagazi"],
      ["ফুলগাজী","Fulgazi"],
      ["পরশুরাম","Parshuram"],
      ["দাগনভূঞা","Daganbhuiyan"]
    ]],
    ["ব্রাহ্মণবাড়িয়া", "Brahmanbaria", [
      ["ব্রাহ্মণবাড়িয়া সদর","Brahmanbaria Sadar"],
      ["কসবা","Kasba"],
      ["নাসিরনগর","Nasirnagar"],
      ["সরাইল","Sarail"],
      ["আশুগঞ্জ","Ashuganj"],
      ["আখাউড়া","Akhaura"],
      ["নবীনগর","Nabinagar"],
      ["বাঞ্ছারামপুর","Bancharampur"],
      ["বিজয়নগর","Bijoynagar"]
    ]],
    ["রাঙ্গামাটি", "Rangamati", [
      ["রাঙ্গামাটি সদর","Rangamati Sadar"],
      ["কাপ্তাই","Kaptai"],
      ["কাউখালী","Kawkhali"],
      ["বাঘাইছড়ি","Baghaichari"],
      ["বরকল","Barkal"],
      ["লংগদু","Langadu"],
      ["রাজস্থলী","Rajasthali"],
      ["বিলাইছড়ি","Belaichari"],
      ["জুরাছড়ি","Juraichari"],
      ["নানিয়ারচর","Naniarchar"]
    ]],
    ["নোয়াখালী", "Noakhali", [
      ["নোয়াখালী সদর","Noakhali Sadar"],
      ["কোম্পানীগঞ্জ","Companiganj"],
      ["বেগমগঞ্জ","Begumganj"],
      ["হাতিয়া","Hatia"],
      ["সুবর্ণচর","Subarnachar"],
      ["কবিরহাট","Kabirhat"],
      ["সেনবাগ","Senbug"],
      ["চাটখিল","Chatkhil"],
      ["সোনাইমুড়ী","Sonaimori"]
    ]],
    ["চাঁদপুর", "Chandpur", [
      ["হাইমচর","Haimchar"],
      ["কচুয়া","Kachua"],
      ["শাহরাস্তি\t","Shahrasti"],
      ["চাঁদপুর সদর","Chandpur Sadar"],
      ["মতলব দক্ষিণ","Matlab South"],
      ["হাজীগঞ্জ","Hajiganj"],
      ["মতলব উত্তর","Matlab North"],
      ["ফরিদগঞ্জ","Faridgonj"]
    ]],
    ["লক্ষ্মীপুর", "Lakshmipur", [
      ["লক্ষ্মীপুর সদর","Lakshmipur Sadar"],
      ["কমলনগর","Kamalnagar"],
      ["রায়পুর","Raipur"],
      ["রামগতি","Ramgati"],
      ["রামগঞ্জ","Ramganj"]
    ]],
    ["চট্টগ্রাম", "Chattogram", [
      ["রাঙ্গুনিয়া","Rangunia"],
      ["সীতাকুন্ড","Sitakunda"],
      ["মীরসরাই","Mirsharai"],
      ["পটিয়া","Patiya"],
      ["সন্দ্বীপ","Sandwip"],
      ["বাঁশখালী","Banshkhali"],
      ["বোয়ালখালী","Boalkhali"],
      ["আনোয়ারা","Anwara"],
      ["চন্দনাইশ","Chandanaish"],
      ["সাতকানিয়া","Satkania"],
      ["লোহাগাড়া","Lohagara"],
      ["হাটহাজারী","Hathazari"],
      ["ফটিকছড়ি","Fatikchhari"],
      ["রাউজান","Raozan"],
      ["কর্ণফুলী","Karnafuli"],
      ["কোতোয়ালী থানা (চট্টগ্রাম)","Kotwali Thana (Chattogram)"],
      ["পাঁচলাইশ থানা","Panchlaish Thana"],
      ["খুলশী থানা","Khulshi Thana"],
      ["ডবলমুরিং থানা","Double Mooring Thana"],
      ["হালিশহর থানা","Halishahar Thana"],
      ["পাহাড়তলী থানা","Pahartali Thana"],
      ["আকবরশাহ থানা","Akbar Shah Thana"],
      ["চকবাজার থানা (চট্টগ্রাম)","Chawkbazar Thana (Chattogram)"],
      ["চান্দগাঁও থানা","Chandgaon Thana"],
      ["বায়েজিদ বোস্তামী থানা","Bayezid Bostami Thana"],
      ["বাকলিয়া থানা","Bakalia Thana"],
      ["বন্দর থানা","Bandar Thana"],
      ["পতেঙ্গা থানা","Patenga Thana"],
      ["ইপিজেড থানা","EPZ Thana"],
      ["সদরঘাট থানা","Sadarghat Thana"]
    ]],
    ["কক্সবাজার", "Coxsbazar", [
      ["কক্সবাজার সদর","Coxsbazar Sadar"],
      ["চকরিয়া","Chakaria"],
      ["কুতুবদিয়া","Kutubdia"],
      ["উখিয়া","Ukhiya"],
      ["মহেশখালী","Moheshkhali"],
      ["পেকুয়া","Pekua"],
      ["রামু","Ramu"],
      ["টেকনাফ","Teknaf"],
      ["ঈদগাঁও","Eidgaon"]
    ]],
    ["খাগড়াছড়ি", "Khagrachhari", [
      ["খাগড়াছড়ি সদর","Khagrachhari Sadar"],
      ["দিঘীনালা","Dighinala"],
      ["পানছড়ি","Panchari"],
      ["লক্ষীছড়ি","Laxmichhari"],
      ["মহালছড়ি","Mohalchari"],
      ["মানিকছড়ি","Manikchari"],
      ["রামগড়","Ramgarh"],
      ["মাটিরাঙ্গা","Matiranga"],
      ["গুইমারা","Guimara"]
    ]],
    ["বান্দরবান", "Bandarban", [
      ["বান্দরবান সদর","Bandarban Sadar"],
      ["আলীকদম","Alikadam"],
      ["নাইক্ষ্যংছড়ি","Naikhongchhari"],
      ["রোয়াংছড়ি","Rowangchhari"],
      ["লামা","Lama"],
      ["রুমা","Ruma"],
      ["থানচি","Thanchi"]
    ]]
  ],
  "Rajshahi": [
    ["সিরাজগঞ্জ", "Sirajganj", [
      ["বেলকুচি","Belkuchi"],
      ["চৌহালি","Chauhali"],
      ["কামারখন্দ","Kamarkhand"],
      ["কাজীপুর","Kazipur"],
      ["রায়গঞ্জ","Raigonj"],
      ["শাহজাদপুর","Shahjadpur"],
      ["সিরাজগঞ্জ সদর","Sirajganj Sadar"],
      ["তাড়াশ","Tarash"],
      ["উল্লাপাড়া","Ullapara"]
    ]],
    ["পাবনা", "Pabna", [
      ["সুজানগর","Sujanagar"],
      ["ঈশ্বরদী","Ishurdi"],
      ["ভাঙ্গুড়া","Bhangura"],
      ["পাবনা সদর","Pabna Sadar"],
      ["বেড়া","Bera"],
      ["আটঘরিয়া","Atghoria"],
      ["চাটমোহর","Chatmohar"],
      ["সাঁথিয়া","Santhia"],
      ["ফরিদপুর","Faridpur"]
    ]],
    ["বগুড়া", "Bogura", [
      ["কাহালু","Kahaloo"],
      ["বগুড়া সদর","Bogra Sadar"],
      ["সারিয়াকান্দি","Shariakandi"],
      ["শাজাহানপুর","Shajahanpur"],
      ["দুপচাচিঁয়া","Dupchanchia"],
      ["আদমদিঘি","Adamdighi"],
      ["নন্দিগ্রাম","Nondigram"],
      ["সোনাতলা","Sonatala"],
      ["ধুনট","Dhunot"],
      ["গাবতলী","Gabtali"],
      ["শেরপুর","Sherpur"],
      ["শিবগঞ্জ","Shibganj"]
    ]],
    ["রাজশাহী", "Rajshahi", [
      ["পবা","Paba"],
      ["দুর্গাপুর","Durgapur"],
      ["মোহনপুর","Mohonpur"],
      ["চারঘাট","Charghat"],
      ["পুঠিয়া","Puthia"],
      ["বাঘা","Bagha"],
      ["গোদাগাড়ী","Godagari"],
      ["তানোর","Tanore"],
      ["বাগমারা","Bagmara"],
      ["বোয়ালিয়া থানা","Boalia Thana"],
      ["মতিহার থানা","Motihar Thana"],
      ["রাজপাড়া থানা","Rajpara Thana"],
      ["শাহ মখদুম থানা","Shah Makhdum Thana"],
      ["চন্দ্রিমা থানা","Chandrima Thana"],
      ["কাশিয়াডাঙ্গা থানা","Kashiadanga Thana"],
      ["কাটাখালী থানা","Katakhali Thana"],
      ["বেলপুকুর থানা","Belpukur Thana"],
      ["এয়ারপোর্ট থানা (রাজশাহী)","Airport Thana (Rajshahi)"]
    ]],
    ["নাটোর", "Natore", [
      ["নাটোর সদর","Natore Sadar"],
      ["সিংড়া","Singra"],
      ["বড়াইগ্রাম","Baraigram"],
      ["বাগাতিপাড়া","Bagatipara"],
      ["লালপুর","Lalpur"],
      ["গুরুদাসপুর","Gurudaspur"],
      ["নলডাঙ্গা","Naldanga"]
    ]],
    ["জয়পুরহাট", "Joypurhat", [
      ["আক্কেলপুর","Akkelpur"],
      ["কালাই","Kalai"],
      ["ক্ষেতলাল","Khetlal"],
      ["পাঁচবিবি","Panchbibi"],
      ["জয়পুরহাট সদর","Joypurhat Sadar"]
    ]],
    ["চাঁপাইনবাবগঞ্জ", "Chapainawabganj", [
      ["চাঁপাইনবাবগঞ্জ সদর","Chapainawabganj Sadar"],
      ["গোমস্তাপুর","Gomostapur"],
      ["নাচোল","Nachol"],
      ["ভোলাহাট","Bholahat"],
      ["শিবগঞ্জ","Shibganj"]
    ]],
    ["নওগাঁ", "Naogaon", [
      ["মহাদেবপুর","Mohadevpur"],
      ["বদলগাছী","Badalgachi"],
      ["পত্নিতলা","Patnitala"],
      ["ধামইরহাট","Dhamoirhat"],
      ["নিয়ামতপুর","Niamatpur"],
      ["মান্দা","Manda"],
      ["আত্রাই","Atrai"],
      ["রাণীনগর","Raninagar"],
      ["নওগাঁ সদর","Naogaon Sadar"],
      ["পোরশা","Porsha"],
      ["সাপাহার","Sapahar"]
    ]]
  ],
  "Khulna": [
    ["যশোর", "Jashore", [
      ["মণিরামপুর","Manirampur"],
      ["অভয়নগর","Abhaynagar"],
      ["বাঘারপাড়া","Bagherpara"],
      ["চৌগাছা","Chougachha"],
      ["ঝিকরগাছা","Jhikargacha"],
      ["কেশবপুর","Keshabpur"],
      ["যশোর সদর","Jessore Sadar"],
      ["শার্শা","Sharsha"]
    ]],
    ["সাতক্ষীরা", "Satkhira", [
      ["আশাশুনি","Assasuni"],
      ["দেবহাটা","Debhata"],
      ["কলারোয়া","Kalaroa"],
      ["সাতক্ষীরা সদর","Satkhira Sadar"],
      ["শ্যামনগর","Shyamnagar"],
      ["তালা","Tala"],
      ["কালিগঞ্জ","Kaliganj"]
    ]],
    ["মেহেরপুর", "Meherpur", [
      ["মুজিবনগর","Mujibnagar"],
      ["মেহেরপুর সদর","Meherpur Sadar"],
      ["গাংনী","Gangni"]
    ]],
    ["নড়াইল", "Narail", [
      ["নড়াইল সদর","Narail Sadar"],
      ["লোহাগড়া","Lohagara"],
      ["কালিয়া","Kalia"]
    ]],
    ["চুয়াডাঙ্গা", "Chuadanga", [
      ["চুয়াডাঙ্গা সদর","Chuadanga Sadar"],
      ["আলমডাঙ্গা","Alamdanga"],
      ["দামুড়হুদা","Damurhuda"],
      ["জীবননগর","Jibannagar"]
    ]],
    ["কুষ্টিয়া", "Kushtia", [
      ["কুষ্টিয়া সদর","Kushtia Sadar"],
      ["কুমারখালী","Kumarkhali"],
      ["খোকসা","Khoksa"],
      ["মিরপুর","Mirpur"],
      ["দৌলতপুর","Daulatpur"],
      ["ভেড়ামারা","Bheramara"]
    ]],
    ["মাগুরা", "Magura", [
      ["শালিখা","Shalikha"],
      ["শ্রীপুর","Sreepur"],
      ["মাগুরা সদর","Magura Sadar"],
      ["মহম্মদপুর","Mohammadpur"]
    ]],
    ["খুলনা", "Khulna", [
      ["পাইকগাছা","Paikgasa"],
      ["ফুলতলা","Fultola"],
      ["দিঘলিয়া","Digholia"],
      ["রূপসা","Rupsha"],
      ["তেরখাদা","Terokhada"],
      ["ডুমুরিয়া","Dumuria"],
      ["বটিয়াঘাটা","Botiaghata"],
      ["দাকোপ","Dakop"],
      ["কয়রা","Koyra"],
      ["খুলনা সদর থানা","Khulna Sadar Thana"],
      ["সোনাডাঙ্গা থানা","Sonadanga Thana"],
      ["খালিশপুর থানা","Khalishpur Thana"],
      ["দৌলতপুর থানা","Daulatpur Thana"],
      ["খান জাহান আলী থানা","Khan Jahan Ali Thana"],
      ["লবণচরা থানা","Labanchara Thana"],
      ["হরিণটানা থানা","Harintana Thana"],
      ["আড়ংঘাটা থানা","Aranghata Thana"]
    ]],
    ["বাগেরহাট", "Bagerhat", [
      ["ফকিরহাট","Fakirhat"],
      ["বাগেরহাট সদর","Bagerhat Sadar"],
      ["মোল্লাহাট","Mollahat"],
      ["শরণখোলা","Sarankhola"],
      ["রামপাল","Rampal"],
      ["মোড়েলগঞ্জ","Morrelganj"],
      ["কচুয়া","Kachua"],
      ["মোংলা","Mongla"],
      ["চিতলমারী","Chitalmari"]
    ]],
    ["ঝিনাইদহ", "Jhenaidah", [
      ["ঝিনাইদহ সদর","Jhenaidah Sadar"],
      ["শৈলকুপা","Shailkupa"],
      ["হরিণাকুন্ডু","Harinakundu"],
      ["কালীগঞ্জ","Kaliganj"],
      ["কোটচাঁদপুর","Kotchandpur"],
      ["মহেশপুর","Moheshpur"]
    ]]
  ],
  "Barishal": [
    ["ঝালকাঠি", "Jhalakathi", [
      ["ঝালকাঠি সদর","Jhalakathi Sadar"],
      ["কাঠালিয়া","Kathalia"],
      ["নলছিটি","Nalchity"],
      ["রাজাপুর","Rajapur"]
    ]],
    ["পটুয়াখালী", "Patuakhali", [
      ["বাউফল","Bauphal"],
      ["পটুয়াখালী সদর","Patuakhali Sadar"],
      ["দুমকি","Dumki"],
      ["দশমিনা","Dashmina"],
      ["কলাপাড়া","Kalapara"],
      ["মির্জাগঞ্জ","Mirzaganj"],
      ["গলাচিপা","Galachipa"],
      ["রাঙ্গাবালী","Rangabali"]
    ]],
    ["পিরোজপুর", "Pirojpur", [
      ["পিরোজপুর সদর","Pirojpur Sadar"],
      ["নাজিরপুর","Nazirpur"],
      ["কাউখালী","Kawkhali"],
      ["ইন্দুরকানী","Indurkani"],
      ["ভান্ডারিয়া","Bhandaria"],
      ["মঠবাড়ীয়া","Mathbaria"],
      ["নেছারাবাদ","Nesarabad"]
    ]],
    ["বরিশাল", "Barisal", [
      ["বরিশাল সদর","Barisal Sadar"],
      ["বাকেরগঞ্জ","Bakerganj"],
      ["বাবুগঞ্জ","Babuganj"],
      ["উজিরপুর","Wazirpur"],
      ["বানারীপাড়া","Banaripara"],
      ["গৌরনদী","Gournadi"],
      ["কোতোয়ালী মডেল থানা (বরিশাল)","Kotwali Model Thana (Barishal)"],
      ["কাউনিয়া থানা (বরিশাল)","Kawnia Thana (Barishal)"],
      ["বন্দর থানা (বরিশাল)","Bandar Thana (Barishal)"],
      ["এয়ারপোর্ট থানা (বরিশাল)","Airport Thana (Barishal)"],
      ["আগৈলঝাড়া","Agailjhara"],
      ["মেহেন্দিগঞ্জ","Mehendiganj"],
      ["মুলাদী","Muladi"],
      ["হিজলা","Hizla"]
    ]],
    ["ভোলা", "Bhola", [
      ["ভোলা সদর","Bhola Sadar"],
      ["বোরহানউদ্দিন","Borhanuddin"],
      ["চরফ্যাশন","Charfesson"],
      ["দৌলতখান","Doulatkhan"],
      ["মনপুরা","Monpura"],
      ["তজুমদ্দিন","Tazumuddin"],
      ["লালমোহন","Lalmohan"]
    ]],
    ["বরগুনা", "Barguna", [
      ["আমতলী","Amtali"],
      ["বরগুনা সদর","Barguna Sadar"],
      ["বেতাগী","Betagi"],
      ["বামনা","Bamna"],
      ["পাথরঘাটা","Pathorghata"],
      ["তালতলি","Taltali"]
    ]]
  ],
  "Sylhet": [
    ["সিলেট", "Sylhet", [
      ["বালাগঞ্জ","Balaganj"],
      ["বিয়ানীবাজার","Beanibazar"],
      ["বিশ্বনাথ","Bishwanath"],
      ["কোম্পানীগঞ্জ","Companiganj"],
      ["ফেঞ্চুগঞ্জ","Fenchuganj"],
      ["গোলাপগঞ্জ","Golapganj"],
      ["গোয়াইনঘাট","Gowainghat"],
      ["জৈন্তাপুর","Jaintiapur"],
      ["কানাইঘাট","Kanaighat"],
      ["সিলেট সদর","Sylhet Sadar"],
      ["জকিগঞ্জ","Zakiganj"],
      ["দক্ষিণ সুরমা","Dakshinsurma"],
      ["ওসমানী নগর","Osmaninagar"],
      ["কোতোয়ালী থানা (সিলেট)","Kotwali Thana (Sylhet)"],
      ["জালালাবাদ থানা","Jalalabad Thana"],
      ["শাহপরান থানা","Shah Poran Thana"],
      ["মোগলাবাজার থানা","Moglabazar Thana"],
      ["এয়ারপোর্ট থানা (সিলেট)","Airport Thana (Sylhet)"]
    ]],
    ["মৌলভীবাজার", "Moulvibazar", [
      ["বড়লেখা","Barlekha"],
      ["কমলগঞ্জ","Kamolganj"],
      ["কুলাউড়া","Kulaura"],
      ["মৌলভীবাজার সদর","Moulvibazar Sadar"],
      ["রাজনগর","Rajnagar"],
      ["শ্রীমঙ্গল","Sreemangal"],
      ["জুড়ী","Juri"]
    ]],
    ["হবিগঞ্জ", "Habiganj", [
      ["নবীগঞ্জ","Nabiganj"],
      ["বাহুবল","Bahubal"],
      ["আজমিরীগঞ্জ","Ajmiriganj"],
      ["বানিয়াচং","Baniachong"],
      ["লাখাই","Lakhai"],
      ["চুনারুঘাট","Chunarughat"],
      ["হবিগঞ্জ সদর","Habiganj Sadar"],
      ["মাধবপুর","Madhabpur"],
      ["শায়েস্তাগঞ্জ","Shaistaganj"]
    ]],
    ["সুনামগঞ্জ", "Sunamganj", [
      ["সুনামগঞ্জ সদর","Sunamganj Sadar"],
      ["শান্তিগঞ্জ","Shantiganj"],
      ["বিশ্বম্ভরপুর","Bishwambarpur"],
      ["ছাতক","Chhatak"],
      ["জগন্নাথপুর","Jagannathpur"],
      ["দোয়ারাবাজার","Dowarabazar"],
      ["তাহিরপুর","Tahirpur"],
      ["ধর্মপাশা","Dharmapasha"],
      ["জামালগঞ্জ","Jamalganj"],
      ["শাল্লা","Shalla"],
      ["দিরাই","Derai"],
      ["মধ্যনগর","Madhyanagar"]
    ]]
  ],
  "Dhaka": [
    ["নরসিংদী", "Narsingdi", [
      ["বেলাবো","Belabo"],
      ["মনোহরদী","Monohardi"],
      ["নরসিংদী সদর","Narsingdi Sadar"],
      ["পলাশ","Palash"],
      ["রায়পুরা","Raipura"],
      ["শিবপুর","Shibpur"]
    ]],
    ["গাজীপুর", "Gazipur", [
      ["কালীগঞ্জ","Kaliganj"],
      ["কালিয়াকৈর","Kaliakair"],
      ["কাপাসিয়া","Kapasia"],
      ["গাজীপুর সদর","Gazipur Sadar"],
      ["শ্রীপুর","Sreepur"],
      ["টঙ্গী পূর্ব থানা","Tongi East Thana"],
      ["টঙ্গী পশ্চিম থানা","Tongi West Thana"],
      ["গাছা থানা","Gacha Thana"],
      ["বাসন থানা","Basan Thana"],
      ["কোনাবাড়ী থানা","Konabari Thana"],
      ["কাশিমপুর থানা","Kashimpur Thana"],
      ["পূবাইল থানা","Pubail Thana"],
      ["জয়দেবপুর থানা","Joydebpur Thana"]
    ]],
    ["শরীয়তপুর", "Shariatpur", [
      ["শরিয়তপুর সদর","Shariatpur Sadar"],
      ["নড়িয়া","Naria"],
      ["জাজিরা","Zajira"],
      ["গোসাইরহাট","Gosairhat"],
      ["ভেদরগঞ্জ","Bhedarganj"],
      ["ডামুড্যা","Damudya"]
    ]],
    ["নারায়ণগঞ্জ", "Narayanganj", [
      ["আড়াইহাজার","Araihazar"],
      ["বন্দর","Bandar"],
      ["নারায়নগঞ্জ সদর","Narayanganj Sadar"],
      ["রূপগঞ্জ","Rupganj"],
      ["সোনারগাঁ","Sonargaon"],
      ["ফতুল্লা থানা","Fatullah Thana"],
      ["সিদ্ধিরগঞ্জ থানা","Siddhirganj Thana"]
    ]],
    ["টাঙ্গাইল", "Tangail", [
      ["বাসাইল","Basail"],
      ["ভুয়াপুর","Bhuapur"],
      ["দেলদুয়ার","Delduar"],
      ["ঘাটাইল","Ghatail"],
      ["গোপালপুর","Gopalpur"],
      ["মধুপুর","Madhupur"],
      ["মির্জাপুর","Mirzapur"],
      ["নাগরপুর","Nagarpur"],
      ["সখিপুর","Sakhipur"],
      ["টাঙ্গাইল সদর","Tangail Sadar"],
      ["কালিহাতী","Kalihati"],
      ["ধনবাড়ী","Dhanbari"]
    ]],
    ["কিশোরগঞ্জ", "Kishoreganj", [
      ["ইটনা","Itna"],
      ["কটিয়াদী","Katiadi"],
      ["ভৈরব","Bhairab"],
      ["তাড়াইল","Tarail"],
      ["হোসেনপুর","Hossainpur"],
      ["পাকুন্দিয়া","Pakundia"],
      ["কুলিয়ারচর","Kuliarchar"],
      ["কিশোরগঞ্জ সদর","Kishoreganj Sadar"],
      ["করিমগঞ্জ","Karimgonj"],
      ["বাজিতপুর","Bajitpur"],
      ["অষ্টগ্রাম","Austagram"],
      ["মিঠামইন","Mithamoin"],
      ["নিকলী","Nikli"]
    ]],
    ["মানিকগঞ্জ", "Manikganj", [
      ["হরিরামপুর","Harirampur"],
      ["সাটুরিয়া","Saturia"],
      ["মানিকগঞ্জ সদর","Manikganj Sadar"],
      ["ঘিওর","Gior"],
      ["শিবালয়","Shibaloy"],
      ["দৌলতপুর","Doulatpur"],
      ["সিংগাইর","Singiar"]
    ]],
    ["ঢাকা", "Dhaka", [
      ["সাভার","Savar"],
      ["আশুলিয়া থানা","Ashulia Thana"],
      ["ধামরাই","Dhamrai"],
      ["কেরাণীগঞ্জ","Keraniganj"],
      ["নবাবগঞ্জ","Nawabganj"],
      ["দোহার","Dohar"],
      ["আদাবর থানা","Adabar Thana"],
      ["উত্তরা পূর্ব থানা","Uttara East Thana"],
      ["উত্তরা পশ্চিম থানা","Uttara West Thana"],
      ["উত্তরখান থানা","Uttarkhan Thana"],
      ["দক্ষিণখান থানা","Dakshinkhan Thana"],
      ["তুরাগ থানা","Turag Thana"],
      ["বিমানবন্দর থানা","Airport Thana"],
      ["খিলক্ষেত থানা","Khilkhet Thana"],
      ["ভাটারা থানা","Vatara Thana"],
      ["বাড্ডা থানা","Badda Thana"],
      ["গুলশান থানা","Gulshan Thana"],
      ["বনানী থানা","Banani Thana"],
      ["ক্যান্টনমেন্ট থানা","Cantonment Thana"],
      ["কাফরুল থানা","Kafrul Thana"],
      ["ভাসানটেক থানা","Bhashantek Thana"],
      ["পল্লবী থানা","Pallabi Thana"],
      ["রূপনগর থানা","Rupnagar Thana"],
      ["মিরপুর মডেল থানা","Mirpur Model Thana"],
      ["শাহ আলী থানা","Shah Ali Thana"],
      ["দারুস সালাম থানা","Darus Salam Thana"],
      ["মোহাম্মদপুর থানা","Mohammadpur Thana"],
      ["শেরেবাংলা নগর থানা","Sher-e-Bangla Nagar Thana"],
      ["তেজগাঁও থানা","Tejgaon Thana"],
      ["তেজগাঁও শিল্পাঞ্চল থানা","Tejgaon Industrial Area Thana"],
      ["হাতিরঝিল থানা","Hatirjheel Thana"],
      ["রামপুরা থানা","Rampura Thana"],
      ["খিলগাঁও থানা","Khilgaon Thana"],
      ["সবুজবাগ থানা","Sabujbagh Thana"],
      ["মুগদা থানা","Mugda Thana"],
      ["মতিঝিল থানা","Motijheel Thana"],
      ["পল্টন থানা","Paltan Thana"],
      ["শাহজাহানপুর থানা","Shahjahanpur Thana"],
      ["রমনা থানা","Ramna Thana"],
      ["শাহবাগ থানা","Shahbagh Thana"],
      ["ধানমন্ডি থানা","Dhanmondi Thana"],
      ["কলাবাগান থানা","Kalabagan Thana"],
      ["নিউমার্কেট থানা","New Market Thana"],
      ["হাজারীবাগ থানা","Hazaribagh Thana"],
      ["লালবাগ থানা","Lalbagh Thana"],
      ["কামরাঙ্গীরচর থানা","Kamrangirchar Thana"],
      ["চকবাজার থানা","Chawkbazar Thana"],
      ["বংশাল থানা","Bangshal Thana"],
      ["কোতোয়ালী থানা","Kotwali Thana"],
      ["সূত্রাপুর থানা","Sutrapur Thana"],
      ["ওয়ারী থানা","Wari Thana"],
      ["গেন্ডারিয়া থানা","Gendaria Thana"],
      ["যাত্রাবাড়ী থানা","Jatrabari Thana"],
      ["ডেমরা থানা","Demra Thana"],
      ["কদমতলী থানা","Kadamtali Thana"],
      ["শ্যামপুর থানা","Shyampur Thana"]
    ]],
    ["মুন্সিগঞ্জ", "Munshiganj", [
      ["মুন্সিগঞ্জ সদর","Munshiganj Sadar"],
      ["শ্রীনগর","Sreenagar"],
      ["সিরাজদিখান","Sirajdikhan"],
      ["লৌহজং","Louhajanj"],
      ["গজারিয়া","Gajaria"],
      ["টংগীবাড়ি","Tongibari"]
    ]],
    ["রাজবাড়ী", "Rajbari", [
      ["রাজবাড়ী সদর","Rajbari Sadar"],
      ["গোয়ালন্দ","Goalanda"],
      ["পাংশা","Pangsa"],
      ["বালিয়াকান্দি","Baliakandi"],
      ["কালুখালী","Kalukhali"]
    ]],
    ["মাদারীপুর", "Madaripur", [
      ["মাদারীপুর সদর","Madaripur Sadar"],
      ["শিবচর","Shibchar"],
      ["কালকিনি","Kalkini"],
      ["রাজৈর","Rajoir"],
      ["ডাসার","Dasar"]
    ]],
    ["গোপালগঞ্জ", "Gopalganj", [
      ["গোপালগঞ্জ সদর","Gopalganj Sadar"],
      ["কাশিয়ানী","Kashiani"],
      ["টুংগীপাড়া","Tungipara"],
      ["কোটালীপাড়া","Kotalipara"],
      ["মুকসুদপুর","Muksudpur"]
    ]],
    ["ফরিদপুর", "Faridpur", [
      ["ফরিদপুর সদর","Faridpur Sadar"],
      ["আলফাডাঙ্গা","Alfadanga"],
      ["বোয়ালমারী","Boalmari"],
      ["সদরপুর","Sadarpur"],
      ["নগরকান্দা","Nagarkanda"],
      ["ভাঙ্গা","Bhanga"],
      ["চরভদ্রাসন","Charbhadrasan"],
      ["মধুখালী","Madhukhali"],
      ["সালথা","Saltha"]
    ]]
  ],
  "Rangpur": [
    ["পঞ্চগড়", "Panchagarh", [
      ["পঞ্চগড় সদর","Panchagarh Sadar"],
      ["দেবীগঞ্জ","Debiganj"],
      ["বোদা","Boda"],
      ["আটোয়ারী","Atwari"],
      ["তেতুলিয়া","Tetulia"]
    ]],
    ["দিনাজপুর", "Dinajpur", [
      ["নবাবগঞ্জ","Nawabganj"],
      ["বীরগঞ্জ","Birganj"],
      ["ঘোড়াঘাট","Ghoraghat"],
      ["বিরামপুর","Birampur"],
      ["পার্বতীপুর","Parbatipur"],
      ["বোচাগঞ্জ","Bochaganj"],
      ["কাহারোল","Kaharol"],
      ["ফুলবাড়ী","Fulbari"],
      ["দিনাজপুর সদর","Dinajpur Sadar"],
      ["হাকিমপুর","Hakimpur"],
      ["খানসামা","Khansama"],
      ["বিরল","Birol"],
      ["চিরিরবন্দর","Chirirbandar"]
    ]],
    ["লালমনিরহাট", "Lalmonirhat", [
      ["লালমনিরহাট সদর","Lalmonirhat Sadar"],
      ["কালীগঞ্জ","Kaliganj"],
      ["হাতীবান্ধা","Hatibandha"],
      ["পাটগ্রাম","Patgram"],
      ["আদিতমারী","Aditmari"]
    ]],
    ["নীলফামারী", "Nilphamari", [
      ["সৈয়দপুর","Syedpur"],
      ["ডোমার","Domar"],
      ["ডিমলা","Dimla"],
      ["জলঢাকা","Jaldhaka"],
      ["কিশোরগঞ্জ","Kishorganj"],
      ["নীলফামারী সদর","Nilphamari Sadar"]
    ]],
    ["গাইবান্ধা", "Gaibandha", [
      ["সাদুল্লাপুর","Sadullapur"],
      ["গাইবান্ধা সদর","Gaibandha Sadar"],
      ["পলাশবাড়ী","Palashbari"],
      ["সাঘাটা","Saghata"],
      ["গোবিন্দগঞ্জ","Gobindaganj"],
      ["সুন্দরগঞ্জ","Sundarganj"],
      ["ফুলছড়ি","Phulchari"]
    ]],
    ["ঠাকুরগাঁও", "Thakurgaon", [
      ["ঠাকুরগাঁও সদর","Thakurgaon Sadar"],
      ["পীরগঞ্জ","Pirganj"],
      ["রাণীশংকৈল","Ranisankail"],
      ["হরিপুর","Haripur"],
      ["বালিয়াডাঙ্গী","Baliadangi"]
    ]],
    ["রংপুর", "Rangpur", [
      ["রংপুর সদর","Rangpur Sadar"],
      ["গংগাচড়া","Gangachara"],
      ["তারাগঞ্জ","Taragonj"],
      ["বদরগঞ্জ","Badargonj"],
      ["মিঠাপুকুর","Mithapukur"],
      ["পীরগঞ্জ","Pirgonj"],
      ["কাউনিয়া","Kaunia"],
      ["পীরগাছা","Pirgacha"],
      ["কোতোয়ালী থানা (রংপুর)","Kotwali Thana (Rangpur)"],
      ["তাজহাট থানা","Tajhat Thana"],
      ["মাহিগঞ্জ থানা","Mahiganj Thana"],
      ["হারাগাছ থানা","Haragachh Thana"],
      ["হাজিরহাট থানা","Hazirhat Thana"],
      ["পরশুরাম থানা (রংপুর)","Parshuram Thana (Rangpur)"]
    ]],
    ["কুড়িগ্রাম", "Kurigram", [
      ["কুড়িগ্রাম সদর","Kurigram Sadar"],
      ["নাগেশ্বরী","Nageshwari"],
      ["ভুরুঙ্গামারী","Bhurungamari"],
      ["ফুলবাড়ী","Phulbari"],
      ["রাজারহাট","Rajarhat"],
      ["উলিপুর","Ulipur"],
      ["চিলমারী","Chilmari"],
      ["রৌমারী","Rowmari"],
      ["চর রাজিবপুর","Charrajibpur"]
    ]]
  ],
  "Mymensingh": [
    ["শেরপুর", "Sherpur", [
      ["শেরপুর সদর","Sherpur Sadar"],
      ["নালিতাবাড়ী","Nalitabari"],
      ["শ্রীবরদী","Sreebordi"],
      ["নকলা","Nokla"],
      ["ঝিনাইগাতী","Jhenaigati"]
    ]],
    ["ময়মনসিংহ", "Mymensingh", [
      ["ফুলবাড়ীয়া","Fulbaria"],
      ["ত্রিশাল","Trishal"],
      ["ভালুকা","Bhaluka"],
      ["মুক্তাগাছা","Muktagacha"],
      ["ময়মনসিংহ সদর","Mymensingh Sadar"],
      ["ধোবাউড়া","Dhobaura"],
      ["ফুলপুর","Phulpur"],
      ["হালুয়াঘাট","Haluaghat"],
      ["গৌরীপুর","Gouripur"],
      ["গফরগাঁও","Gafargaon"],
      ["ঈশ্বরগঞ্জ","Iswarganj"],
      ["নান্দাইল","Nandail"],
      ["তারাকান্দা","Tarakanda"]
    ]],
    ["জামালপুর", "Jamalpur", [
      ["জামালপুর সদর","Jamalpur Sadar"],
      ["মেলান্দহ","Melandah"],
      ["ইসলামপুর","Islampur"],
      ["দেওয়ানগঞ্জ","Dewangonj"],
      ["সরিষাবাড়ী","Sarishabari"],
      ["মাদারগঞ্জ","Madarganj"],
      ["বকশীগঞ্জ","Bokshiganj"]
    ]],
    ["নেত্রকোণা", "Netrokona", [
      ["বারহাট্টা","Barhatta"],
      ["দুর্গাপুর","Durgapur"],
      ["কেন্দুয়া","Kendua"],
      ["আটপাড়া","Atpara"],
      ["মদন","Madan"],
      ["খালিয়াজুরী","Khaliajuri"],
      ["কলমাকান্দা","Kalmakanda"],
      ["মোহনগঞ্জ","Mohongonj"],
      ["পূর্বধলা","Purbadhala"],
      ["নেত্রকোণা সদর","Netrokona Sadar"]
    ]]
  ]
};
