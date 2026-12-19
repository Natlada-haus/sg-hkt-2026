(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const p of o.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&t(p)}).observe(document,{childList:!0,subtree:!0});function r(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function t(i){if(i.ep)return;i.ep=!0;const o=r(i);fetch(i.href,o)}})();function b(e){return`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e)}`}function n(e,a="เปิดใน Google Maps"){return`<a class="maps" href="${b(e)}" target="_blank" rel="noopener noreferrer">${a}</a>`}const c={version:"v8",date:"19 ธ.ค. 2026",dates:"26–30 ธ.ค. 2026"},C=[{when:"ส. 26 ธ.ค.",airline:"Scoot",code:"TR609",craft:"A320",route:"09:15 BKK → 12:50 SIN Changi T1",seats:"ที่นั่ง 1A และ 1B",bags:"กระเป๋าถืออย่างเดียว · แนะนำไม่เกิน 8 กก. และ 54×38×23 ซม.",status:"booked",maps:"Suvarnabhumi Airport"},{when:"จ. 28 ธ.ค.",airline:"Scoot",code:"TR652",craft:"",route:"18:15 SIN → 19:20 HKT",seats:"",bags:"กระเป๋าถืออย่างเดียว",status:"booked",maps:"Singapore Changi Airport Terminal 1"},{when:"พ. 30 ธ.ค.",airline:"Thai Vietjet",code:"VZ311",craft:"",route:"19:35 HKT → 21:05 BKK",seats:"",bags:"กระเป๋าถืออย่างเดียว",status:"booked",maps:"Phuket International Airport"}],w=[{city:"สิงคโปร์ · 26–28 ธ.ค.",name:"The Clan Hotel Singapore",detail:"10 Cross Street, Singapore 048417",notes:"เดินประมาณ 2 นาทีถึง Telok Ayer MRT ทางออก D · ประมาณ 5 นาทีถึง Common Man Stanley St · เช็กอิน 15:00 · เช็กเอาต์ 12:00 · ฝากกระเป๋าได้โดยไม่มีค่าบริการเพิ่ม",status:"booked",maps:"The Clan Hotel Singapore 10 Cross Street"},{city:"ภูเก็ต · คืน 28 ธ.ค.",name:"IndoChine Resort & Villas",detail:"ป่าตอง / กะหลิม",notes:"คืนแรกหลังลงภูเก็ตจากเที่ยวบิน TR652",status:"booked",maps:"IndoChine Resort Villas Phuket"},{city:"ภูเก็ต · คืน 29 ธ.ค.",name:"Courtyard by Marriott Phuket Town",detail:"Phuket Town",notes:"ย้ายจาก IndoChine ในวันที่ 29 แล้วพักคืนก่อนบินกลับ",status:"booked",maps:"Courtyard by Marriott Phuket Town"}],k=[{item:"Scoot TR609",when:"26 ธ.ค. · 09:15",provider:"Scoot",price:"จองแล้ว",status:"booked"},{item:"The Clan Hotel Singapore",when:"26–28 ธ.ค.",provider:"โรงแรม",price:"2 คืน",status:"booked"},{item:"teamLab Future World",when:"26 ธ.ค. · 16:30",provider:"ArtScience Museum",price:"S$78 สำหรับ 2 ผู้ใหญ่",status:"open"},{item:"Christmas Wonderland 2026",when:"26 ธ.ค. · 18:30–23:00",provider:"Gardens by the Bay",price:"Super Peak S$13 ล่วงหน้า",status:"open"},{item:"Flower Dome + Cloud Forest หรือ OCBC Skyway",when:"26 ธ.ค. ค่ำ",provider:"Gardens by the Bay",price:"S$46 หรือ Skyway S$14",status:"decide"},{item:"Cable Car SkyPass ไป-กลับ",when:"27 ธ.ค. · 09:00",provider:"Klook",price:"2 ผู้ใหญ่ · ฿1,234",status:"booked"},{item:"Singapore Oceanarium",when:"27 ธ.ค. · 10:00",provider:"Trip.com / RWS Priority Entry",price:"รวมในชุดกับ USS",status:"booked"},{item:"Universal Studios Singapore",when:"27 ธ.ค. · 13:00–19:00",provider:"Trip.com / RWS Priority Entry",price:"฿5,768 รวม Oceanarium สำหรับ 2 ผู้ใหญ่",status:"booked"},{item:"Harry Potter: Visions of Magic",when:"27 ธ.ค. · 19:30",provider:"Fever",price:"2 ผู้ใหญ่ · S$118.40 ประมาณ ฿3,097",status:"booked"},{item:"Scoot TR652",when:"28 ธ.ค. · 18:15",provider:"Scoot",price:"จองแล้ว",status:"booked"},{item:"IndoChine Resort & Villas",when:"คืน 28 ธ.ค.",provider:"โรงแรม",price:"1 คืน",status:"booked"},{item:"Courtyard by Marriott Phuket Town",when:"คืน 29 ธ.ค.",provider:"โรงแรม",price:"1 คืน",status:"booked"},{item:"Thai Vietjet VZ311",when:"30 ธ.ค. · 19:35",provider:"Thai Vietjet",price:"จองแล้ว",status:"booked"}],h={d26:{id:"d26",kicker:"Day 1 · เสาร์ 26 ธ.ค. 2026",title:"สวัสดีสิงคโปร์ · Jewel · ArtScience · Gardens",lede:"ลงเครื่อง 12:50 · ส่งกระเป๋าไปโรงแรม · กินเที่ยงที่ Jewel · กาแฟที่ Marina Bay Sands · ค่ำดูไฟคริสต์มาส",color:"var(--red)",image:"./img/jewel.jpg",imageAlt:"ภาพวาดคู่เดินทางยืนชมน้ำตกในร่มที่ Jewel Changi",look:"วันนี้ใส่ Airport Chic · เสื้อไหมพรมกรมท่า · ยีนส์ฟ้าอ่อน · คาร์ดิแกนเทา · Carlyn Grey · ASICS",route:["Changi T1 12:50","ส่งกระเป๋า Jewel","เที่ยง Jewel","กาแฟ MBS","ArtScience 16:30","Gardens","The Clan Hotel"],stops:[{time:"09:15",title:"Scoot TR609 ออกจากสุวรรณภูมิ",body:"เครื่อง A320 · ที่นั่ง 1A และ 1B · กระเป๋าถืออย่างเดียว · แนะนำแพ็กไม่เกิน 8 กก. และขนาด 54×38×23 ซม. · ถึงสุวรรณภูมิประมาณ 06:45",maps:"Suvarnabhumi Airport"},{time:"12:50",title:"ลง Changi Terminal 1",body:"ผ่าน ตม. ประมาณ 20–30 นาที · จากนั้นไปส่งกระเป๋าก่อน 14:00",maps:"Singapore Changi Airport Terminal 1"},{time:"ก่อน 14:00",title:"ส่งกระเป๋าที่ Changi Baggage Delivery",body:"Jewel ชั้น 1 จุด Smarte Carte · ส่งถึง The Clan Hotel ภายใน 18:00 · ใบแรก S$35 · ใบถัดไปใบละ S$30 · จะได้เที่ยวตัวเบาโดยไม่ต้องลากกระเป๋าเข้าเมือง",maps:"Jewel Changi Airport"},{time:"เที่ยง",title:"มื้อเที่ยงที่ Jewel Changi",body:"กินที่ Jewel หลังส่งกระเป๋า · รอบนี้ไม่ไป Tian Tian ที่ Maxwell",backup:"ถ้าคิวร้านใน Jewel ยาว ให้เลือกศูนย์อาหารใน Jewel แล้วไปต่อได้ทันที",maps:"Jewel Changi Airport"},{time:"บ่าย",title:"กาแฟที่ Marina Bay Sands",body:"Bacha Coffee #B2-13/14 หรือ Ralph's Coffee #01-71 · พักก่อนเข้ารอบ ArtScience",maps:"Marina Bay Sands"},{time:"16:30",title:"ArtScience Museum · teamLab Future World",body:"S$78 สำหรับผู้ใหญ่ 2 คน · สถานะยังไม่จอง · เข้ารอบสุดท้าย 17:00 · พิพิธภัณฑ์ปิด 18:00",badge:"open",maps:"ArtScience Museum Singapore"},{time:"18:30",title:"Gardens by the Bay · Christmas Wonderland 2026",body:"เปิด 18:30–23:00 · ตั๋ว Super Peak S$13 ถ้าซื้อล่วงหน้า · Garden Rhapsody รอบ 19:10, 19:45, 20:45 และ 21:35",backup:"ตัวเลือกเสริมที่ยังรอตัดสินใจ: Flower Dome + Cloud Forest S$46 หรือ OCBC Skyway S$14",badge:"decide",maps:"Gardens by the Bay"},{time:"ค่ำ",title:"เช็กอิน The Clan Hotel Singapore",body:"10 Cross Street · เช็กอินตั้งแต่ 15:00 · กระเป๋าที่ส่งจากสนามบินควรถึงภายใน 18:00 · เดินประมาณ 2 นาทีถึง Telok Ayer MRT ทางออก D",maps:"The Clan Hotel Singapore 10 Cross Street"}],tips:["วันนี้เน้นตัวเบา เพราะกระเป๋าถูกส่งไปโรงแรม","ถ้ายังไม่ได้ซื้อ teamLab ให้เช็กที่นั่งรอบ 16:30 ก่อนถึงวันเดินทาง","Garden Rhapsody และโซน Supertree ไม่เสียค่าเข้า แต่ Christmas Wonderland เป็นงานที่มีบัตร"]},d27:{id:"d27",kicker:"Day 2 · อาทิตย์ 27 ธ.ค. 2026",title:"Sentosa · กระเช้า · Oceanarium · USS · Harry Potter",lede:"ตั๋วหลัก 3 รายการจองครบแล้ว · ตารางผ่อนลง · ขากลับใช้ Sentosa Express และ MRT ไม่ต้องรีบขึ้นกระเช้าค่ำ",color:"var(--green)",image:"./img/uss.jpg",imageAlt:"ภาพวาดคู่เดินทางถือแผนที่หน้าลูกโลก Universal Studios",look:"วันนี้ใส่ Playful / Magical Preppy · เสื้อครีม Pomelo · กระโปรงจีบครีม · Carlyn Grey · ASICS · ผ้าพันคอลายบ้านเฉพาะช่วง Harry Potter",route:["Common Man 08:00","Cable Car 09:00","Oceanarium 10:00","เที่ยง WEAVE","USS 13:00–19:00","Harry Potter 19:30","กลับโรงแรม"],stops:[{time:"08:00",title:"อาหารเช้า Common Man Coffee Roasters Stanley St",body:"เดินประมาณ 5 นาทีจาก The Clan Hotel · ร้านเปิด 07:30 · walk-in",backup:"สำรอง: Tiong Bahru Bakery ที่ VivoCity ถ้าออกจากโรงแรมช้า",maps:"Common Man Coffee Roasters 11 Stanley Street Singapore"},{time:"09:00",title:"Singapore Cable Car SkyPass ไป-กลับ",body:"จองแล้วผ่าน Klook · ผู้ใหญ่ 2 คน · ฿1,234 · ขึ้นที่ HarbourFront Tower 2 ชั้น 15 · วิวท่าเรือช่วงเช้า",badge:"booked",maps:"Singapore Cable Car HarbourFront Tower 2"},{time:"10:00",title:"Singapore Oceanarium",body:"จองแล้วผ่าน Trip.com / RWS Priority Entry · สแกนคิวอาร์ที่ทางเข้าได้เลย ไม่ต้องเลือกรอบเวลา · กลับเข้าใหม่ในวันเดียวกันได้ถ้ามีตราประทับที่มือ",badge:"booked",maps:"Singapore Oceanarium"},{time:"12:00",title:"มื้อเที่ยงที่ WEAVE / Resorts World Sentosa",body:"กินใกล้ ๆ ก่อนเข้า USS ตอน 13:00 · Asian Food Hall ที่ WEAVE เป็นตัวเลือกที่เดินถึงง่าย",maps:"WEAVE Resorts World Sentosa"},{time:"13:00",title:"Universal Studios Singapore",body:"จองแล้ว · อยู่ได้ถึงประมาณ 19:00 · Priority Entry · เข้าได้ครั้งเดียว ออกแล้วกลับเข้าไม่ได้ · Jurassic Park Rapids Adventure ปิดปรับปรุง",badge:"booked",maps:"Universal Studios Singapore"},{time:"19:30",title:"Harry Potter: Visions of Magic",body:"จองแล้วผ่าน Fever · รอบ 19:30 · ผู้ใหญ่ 2 คน · S$118.40 ประมาณ ฿3,097 · อยู่ที่ WEAVE ชั้น B1 · เปิดถึง 22:00 · ใช้เวลาประมาณ 1.5–2 ชั่วโมง · ข้างในไม่มีห้องน้ำ ให้เข้าห้องน้ำก่อน",badge:"booked",maps:"Harry Potter Visions of Magic Singapore"},{time:"21:00+",title:"มื้อค่ำ แล้วกลับด้วย Sentosa Express และ MRT",body:"หลังโชว์ค่อยกินได้ถ้ายังไหว · กลับ Resorts World → VivoCity → MRT สาย NE · ไม่ต้องรีบตามรอบกระเช้าค่ำ",maps:"VivoCity Singapore"}],tips:["USS ออกแล้วกลับเข้าไม่ได้ จึงกินและเข้าห้องน้ำให้เรียบร้อยก่อนออกจากสวน","Harry Potter ไม่มีห้องน้ำด้านใน","แผนที่ด้านล่างเป็นแผนที่ฉบับ v7 ซึ่งยังมีขากลับด้วยกระเช้า · แพลนปัจจุบันกลับด้วยรถไฟฟ้า"]},d28:{id:"d28",kicker:"Day 3 · จันทร์ 28 ธ.ค. 2026",title:"กาแฟ · Dearborn · Jewel · บินไปภูเก็ต",lede:"เช้าแบบฉบับ v7 · เช็กเอาต์ 12:00 และฝากกระเป๋าได้ · ออกไป Changi ให้ทัน Scoot TR652 เวลา 18:15",color:"var(--mustard)",image:"./img/hawker.jpg",imageAlt:"ภาพวาดคู่เดินทางกินอาหารที่ศูนย์อาหารสิงคโปร์",look:"วันนี้ใส่ Elegant City Girl · เสื้อดำกระดุมทอง · ยีนส์ขาว · แว่นกันแดด · Labella Pistachio · ASICS",route:["Tiong Hoe","Dearborn","เช็กเอาต์ 12:00","Baskin","Jewel","TR652 18:15","IndoChine"],stops:[{time:"08:15",title:"Tiong Hoe takeaway แล้วเรียก Grab",body:"Guoco Tower #B1-09 · จันทร์เปิด 08:00–17:30 · สั่งกลับบ้าน · จากนั้น Grab ไป Dearborn ประมาณ 15 นาที",backup:"สำรอง: Common Man Stanley St เปิด 07:30 แล้วเรียก Grab จากหน้าร้าน",maps:"Tiong Hoe Specialty Coffee Guoco Tower"},{time:"09:00",title:"Dearborn Breakfast Club",body:"46 Kim Yam Road #03-04 · เปิด 09:00–15:00 · จันทร์เปิด หยุดอังคาร · walk-in เท่านั้น · บรันช์ประมาณ 09:00–10:15",backup:"ถ้าคิวยาว: Common Man Coffee Roasters Martin Road",maps:"Dearborn Breakfast Club Singapore"},{time:"12:00",title:"เช็กเอาต์ The Clan Hotel และฝากกระเป๋า",body:"เช็กเอาต์ 12:00 · โรงแรมรับฝากกระเป๋าโดยไม่มีค่าบริการเพิ่ม · เดินเล่นย่าน Duxton / Telok Ayer ได้ตัวเบา",maps:"The Clan Hotel Singapore 10 Cross Street"},{time:"ถ้าหิว",title:"ของว่างที่ Maxwell ไม่บังคับ",body:"Jin Hua #01-77 เปิด 11:30–19:30 หยุดพฤหัส · Tian Tian หยุดวันจันทร์",maps:"Maxwell Food Centre Singapore"},{time:"12:30",title:"MRT ไป Expo",body:"จากย่านโรงแรมไปสถานีที่ใกล้ที่สุด แล้วนั่งต่อไป Expo ประมาณ 40 นาที",maps:"Expo MRT Station Singapore"},{time:"13:20",title:"Baskin-Robbins Changi City Point",body:"#01-K31 / #01-K6 · จันทร์ 12:00–21:30 · walk-in",backup:"สำรอง: BingXue Tea & Ice Cream ในห้างเดียวกัน",maps:"Baskin-Robbins Changi City Point"},{time:"14:00",title:"Jewel · ของกินและของฝาก",body:"Aloha Poké #05-200 · llaollao #B2-271 · Pokémon Center ชั้น 4 · ดู Rain Vortex",backup:"สำรอง: Poulet Bijou หรือ Gelatissimo ใน Jewel",maps:"Jewel Changi Airport"},{time:"14:50",title:"กาแฟก่อนบิน",body:"% Arabica Jewel #01-K208 ใกล้ Rain Vortex · เปิด 10:00–22:00 · ประมาณ 15:15 ค่อยเข้า Terminal 1",backup:"สำรอง: Café Kitsuné #01-K209",maps:"Arabica Jewel Changi Airport"},{time:"18:15",title:"Scoot TR652 ไปภูเก็ต",body:"ออก 18:15 ถึงภูเก็ต 19:20 · กระเป๋าถืออย่างเดียว · คืนนี้พักที่ IndoChine Resort & Villas ย่านป่าตอง / กะหลิม",maps:"IndoChine Resort Villas Phuket"}],tips:["รับกระเป๋าที่ฝากไว้ก่อนออกจากโรงแรมไปสนามบิน","วันจันทร์ Tian Tian ปิด จึงไม่ต้องแวะถ้าตั้งใจกินร้านนี้","เผื่อเวลาเข้า ตม. ขาออกที่ Changi ช่วงเย็น"]}},s={image:"./img/phuket.jpg",imageAlt:"ภาพวาดคู่เดินทางเดินเล่นถนนเมืองเก่าภูเก็ต",lodging:[{when:"คืน 28 ธ.ค.",name:"IndoChine Resort & Villas",detail:"ป่าตอง / กะหลิม · ถึงหลังเที่ยวบิน TR652 ลง 19:20",maps:"IndoChine Resort Villas Phuket"},{when:"คืน 29 ธ.ค.",name:"Courtyard by Marriott Phuket Town",detail:"ย้ายที่พักในวันที่ 29 · ใกล้ตัวเมืองภูเก็ต",maps:"Courtyard by Marriott Phuket Town"}],notes:["จากฉบับ v4: ภูเก็ตเป็นช่วงครอบครัว ไม่ต้องเร่ง · มื้อเช้าให้นัดดาเป็นคนเลือกได้","ฉบับเก่าวาง Hanuman World เช้าวันที่ 29, พักบ่าย, เดินเมืองเก่า, ชมวิวเขารังตอนเย็น และมื้อค่ำกับครอบครัว · ใช้เป็นไอเดียได้ถ้าจังหวะย้ายโรงแรมยังเหลือเวลา","เขารังไม่เสียค่าเข้า · ระวังลิง และเก็บของกินให้มิด","วันที่ 30 เก็บของที่ Courtyard แล้วไปสนามบินภูเก็ตให้ทัน Thai Vietjet VZ311 เวลา 19:35"],flight:{title:"Thai Vietjet VZ311",body:"พุธ 30 ธ.ค. · 19:35 HKT → 21:05 BKK · กระเป๋าถืออย่างเดียว · จองแล้ว",maps:"Phuket International Airport"}},f=[{label:"Cable Car SkyPass ไป-กลับ · Klook · 2 ผู้ใหญ่",value:"฿1,234"},{label:"Oceanarium + USS · Trip.com / RWS · 2 ผู้ใหญ่",value:"฿5,768"},{label:"Harry Potter: Visions of Magic · Fever · 2 ผู้ใหญ่",value:"S$118.40 · ประมาณ ฿3,097"},{label:"รวมตั๋วที่จองแล้ว 3 รายการ",value:"฿10,099 · ประมาณ ฿5,050 ต่อคน"}],$=[{id:"v1",badge:"v1",date:"19 พ.ย. 2026",title:"สมุดเล่มแรก · ยังไม่ล็อกเที่ยวบิน",changes:["ฉบับตั้งต้นของทริป 26–30 ธ.ค.","ขาไปยังเป็นตัวเลือก แนะนำ TG403 ถึง 11:15","Day 1 ไชน่าทาวน์ วัดพระเขี้ยวแก้ว แล้วค่ำดูโชว์ไฟ","Day 2 USS ทั้งวัน · Day 3 จูเวลแล้วบิน SQ732 ไปภูเก็ตบ่าย","ภูเก็ตพักแถวถนนถลาง และกลับกรุงเทพฯ ช่วงบ่ายของวันที่ 30"],snapshot:[{day:"ภาพรวม",items:["สิงคโปร์ 2 คืน ย่าน Outram / ไชน่าทาวน์","ภูเก็ต 2 คืน บ้านนัดดาและที่พักแถวถนนถลาง","เที่ยวบินยังไม่จอง"]},{day:"Day 1 · 26 ธ.ค.",items:["TG403 ออก 07:45 ถึง Changi T2 11:15","เที่ยง Maxwell / Tian Tian","วัดพระเขี้ยวแก้วและเดินไชน่าทาวน์","เช็กอินแล้วพักบ่าย","Gardens, Garden Rhapsody, Spectra","สะเต๊ะที่ Lau Pa Sat"]},{day:"Day 2 · 27 ธ.ค.",items:["USS 10:00–21:00","แนะนำ Express เพราะเป็นวันอาทิตย์ช่วงปิดเทอม"]},{day:"Day 3 · 28 ธ.ค.",items:["เช้าจูเวล Rain Vortex และ Pokémon Center","SQ732 ออก 12:50 ถึงภูเก็ต 13:55","ค่ำเจอครอบครัว"]},{day:"Day 4–5",items:["29 ธ.ค. Hanuman World เมืองเก่า เขารัง","30 ธ.ค. บินกลับช่วงบ่าย ตัวเลือก TG212"]}]},{id:"v2",badge:"v2",date:"21 พ.ย. 2026",title:"จอง Scoot แล้ว · เพิ่ม ArtScience และ Harry Potter",changes:["ใส่ตั๋ว Scoot TR609 และ TR652 ที่จองแล้ว กระเป๋าถืออย่างเดียว","Day 1 เปลี่ยนเป็นถึง 12:50 แล้วไป ArtScience บ่าย","เพิ่ม Harry Potter รอบ 19:00 และ Baskin-Robbins","มีแพลน 1 นอนไชน่าทาวน์คืนแรก แล้วย้ายไป Sentosa คืน 27","ตัดวัดพระเขี้ยวแก้ว และย้ายมื้อค่ำครอบครัวไปวันที่ 29","เช้า 28 มีช่วงทะเล ก่อนไปจูเวล"],snapshot:[{day:"เที่ยวบิน",items:["TR609 09:15 BKK → 12:50 SIN","TR652 18:15 SIN → 19:20 HKT","ขากลับ 30 ธ.ค. ยังไม่จอง"]},{day:"ที่พักสิงคโปร์",items:["แพลน 1: คืน 26 ไชน่าทาวน์ แล้วคืน 27 Sentosa","แพลน 2: นอนในเมืองทั้ง 2 คืน"]},{day:"Day 1",items:["ฝากกระเป๋าไชน่าทาวน์","ArtScience บ่าย","Garden Rhapsody และ Spectra"]},{day:"Day 2",items:["USS แล้วต่อ Harry Potter 19:00","ค้างที่ Sentosa"]},{day:"Day 3",items:["ทะเลเช้า","Baskin และจูเวล","Scoot 18:15 ถึงภูเก็ตค่ำ"]}]},{id:"v3",badge:"v3",date:"21 พ.ย. 2026",title:"ย้าย Oceanarium มาเช้าวันที่ 28",changes:["Day 3 เปลี่ยนจากทะเลอย่างเดียว เป็นทะเลสั้น ๆ แล้วต่อ Oceanarium รอบ 10:00","ยังนอน Sentosa คืนวันที่ 27","ยังไปจูเวลช่วงบ่ายก่อนบิน TR652","ขากลับภูเก็ตยังไม่จอง"],snapshot:[{day:"Day 3 · 28 ธ.ค.",items:["เช็กเอาต์ที่พัก Sentosa","แวะทะเลสั้น ๆ","Oceanarium รอบ 10:00","จูเวลและ llaollao","TR652 18:15"]},{day:"ส่วนที่คงจาก v2",items:["Scoot สองขาจองแล้ว","ArtScience บ่าย 26","USS และ Harry Potter วันที่ 27","ครอบครัวภูเก็ตวันที่ 29"]}]},{id:"v4",badge:"v4",date:"21 พ.ย. 2026",title:"เก็บรายละเอียดกิน แต่งตัว และภูเก็ต",changes:["Baskin เหลือรอบเดียวของทริป","เพิ่มร้านกินเบา ๆ, Dearborn และ llaollao","เพิ่มหน้าอากาศและการแต่งกาย","คง Oceanarium เช้า 28","ภูเก็ตวันที่ 29: Hanuman World, เมืองเก่า, เขารัง, มื้อค่ำครอบครัว","วันที่ 30 ยังเป็นบินกลับช่วงบ่ายที่ยังไม่จอง"],snapshot:[{day:"สิงคโปร์",items:["คืน 26 ไชน่าทาวน์ คืน 27 Sentosa ตามแพลน 1","Day 2 USS และ Harry Potter","Day 3 Oceanarium แล้วจูเวล"]},{day:"ภูเก็ตจากฉบับ v4",items:["ถึงภูเก็ตค่ำ 28 จึงย้ายมื้อครอบครัวไป 29","29 ธ.ค. Hanuman World เช้า, พักบ่าย, เมืองเก่า, เขารัง 17:00, มื้อค่ำที่บ้าน","ร้านมื้อเช้าภูเก็ตให้นัดดาเลือก","30 ธ.ค. ตัวเลือกบินบ่าย เช่น TG212 ยังไม่จอง"]}]},{id:"chinatown",badge:"Chinatown Option",date:"21 พ.ย. 2026",title:"ทางเลือกนอนในเมืองทั้ง 2 คืน",changes:["ตัดการย้ายไปนอน Sentosa และตัดช่วงทะเล","Oceanarium ย้ายมาเช้าวันที่ 27 คู่กับ USS และ Harry Potter","ฉบับร่างแรกนอน Mercure ICON ไชน่าทาวน์ และกิน Dearborn วันแรก","ฉบับถัดมาเปลี่ยนวันแรกเป็น MRT ไป Tian Tian และกลับด้วยกระเช้า","ฉบับ Duxton ย้ายไป Mondrian Duxton เพิ่มกาแฟทุกวัน และ Dearborn เช้าวันที่ 28"],snapshot:[{day:"ร่างไชน่าทาวน์",items:["Day 1 Dearborn แล้ว Mercure ICON, ArtScience, Gardens","Day 2 Oceanarium 10:00, USS, Harry Potter 19:00, กลับไชน่าทาวน์","Day 3 เดินไชน่าทาวน์, Maxwell, Baskin, Jewel, TR652"]},{day:"ฉบับ Duxton",items:["นอน Mondrian Singapore Duxton ทั้ง 2 คืน","Day 1 Tian Tian, Nylon Coffee, ArtScience","Day 2 Common Man, Oceanarium, USS, Harry Potter, กระเช้าค่ำ","Day 3 Tiong Hoe, Dearborn, Baskin, Jewel"]}]},{id:"v5",badge:"v5",date:"24 พ.ย. 2026",title:"แพลนสิงคโปร์ฉบับ Mondrian",changes:["ล็อก Mondrian Duxton ทั้ง 2 คืน","Day 2 กลับด้วยกระเช้าหลัง Harry Potter","มีแผนที่เส้นทาง Sentosa","เพิ่มหน้าร้านบรันช์และกาแฟสำรอง","มีเช็กลิสต์ตั๋วและปฏิทินเตรียมตัว"],snapshot:[{day:"Day 1",items:["TR609 ถึง 12:50","MRT ไป Telok Ayer","Tian Tian","เช็กอิน Mondrian แล้ว Nylon","ArtScience 16:30","Gardens และ Din Tai Fung"]},{day:"Day 2",items:["Common Man 07:50","Oceanarium 10:00","USS","Harry Potter 19:00","กระเช้าค่ำกลับ HarbourFront"]},{day:"Day 3",items:["Tiong Hoe และ Dearborn","เช็กเอาต์","Baskin, Jewel","TR652 ไปภูเก็ต"]}]},{id:"v6",badge:"v6",date:"24 พ.ย. 2026",title:"Day 2 มีแบบ A และ B · ทุกร้านมีร้านสำรอง",changes:["Day 2 แยกเป็นกระเช้าเช้า หรือกระเช้าค่ำ","แนะนำแบบ B เป็นหลัก ถ้า Harry Potter จบราว 20:00","ทุกร้านอาหารมีร้านสำรองใกล้ ๆ","ยังนอน Mondrian Duxton","โรงแรมยังระบุว่ายังไม่จองในเช็กลิสต์ฉบับนั้น"],snapshot:[{day:"Day 2 แบบ A",items:["กาแฟ 07:30","กระเช้าเปิด 08:45","Oceanarium 10:00","USS และ Harry Potter","กลับ Sentosa Express ประมาณ 21:00"]},{day:"Day 2 แบบ B",items:["กาแฟ 07:50","ไป Sentosa ด้วยรถไฟฟ้า","Harry Potter 19:00","กระเช้าค่ำประมาณ 20:30","กลับโรงแรมประมาณ 21:30"]}]},{id:"v7",badge:"v7",date:"28 พ.ย. 2026",title:"เพิ่มลุค แพ็กของ และภูเก็ต IndoChine",changes:["โรงแรมสิงคโปร์กลับเป็นรอยืนยัน เวลาเดินสมมติย่าน Duxton","เพิ่มหน้าลุค 3 วัน และพาเลตที่ไม่มีสีไวน์","เพิ่มเช็กลิสต์แพ็กของแบบติ๊กได้ในเล่ม","คืน 28 ไป IndoChine ป่าตอง แล้ววันที่ 29 ย้าย Courtyard Phuket Town","Day 2 ยังมีแบบ A/B และแผนที่กระเช้าค่ำ"],snapshot:[{day:"Day 1",items:["Tian Tian ที่ Maxwell","Nylon Coffee","ArtScience","Gardens","Din Tai Fung","โรงแรมรอยืนยัน"]},{day:"Day 2",items:["ยังเลือกกระเช้าเช้าหรือค่ำ","Oceanarium, USS, Harry Potter ยังเป็นรายการที่ต้องซื้อ"]},{day:"Day 3 และภูเก็ต",items:["Dearborn และ Jewel ตามแพลนเดิม","TR652 ถึง 19:20 แล้วไป IndoChine","29 ธ.ค. ย้าย Courtyard Phuket Town"]},{day:"ลุค",items:["วัน 1 Airport Chic","วัน 2 Playful / Magical Preppy","วัน 3 Elegant City Girl"]}]},{id:"v8",badge:"v8 · ปัจจุบัน",date:"19 ธ.ค. 2026",title:"แพลนล่าสุดที่ใช้เดินทาง",current:!0,changes:["โรงแรมสิงคโปร์เป็น The Clan Hotel Singapore","Day 1 ส่งกระเป๋าที่ Jewel, กินเที่ยงที่ Jewel, กาแฟที่ Marina Bay Sands, Christmas Wonderland","Day 2 จองครบกระเช้า Oceanarium USS และ Harry Potter รอบ 19:30","ตัดกระเช้าขากลับค่ำ กลับด้วย Sentosa Express และ MRT","เช็กเอาต์สิงคโปร์ 12:00 และฝากกระเป๋าได้","ขากลับเป็น Thai Vietjet VZ311 เวลา 19:35","ที่นั่งขาไปคือ 1A และ 1B และย้ำกระเป๋าถือไม่เกิน 8 กก."],snapshot:[{day:"ใช้แท็บด้านบน",items:["ภาพรวมและการจอง","แผนรายวัน 26–30 ธ.ค.","ลุคและเช็กลิสต์","ฉบับนี้คือแพลนปัจจุบัน"]}]}],T=[{name:"กรมท่า",en:"Navy",color:"#1B365D"},{name:"ยีนส์",en:"Denim",color:"#7FA8C9"},{name:"ครีม",en:"Cream",color:"#F0E4C8"},{name:"ขาว",en:"White",color:"#FFFCF7"},{name:"ดำ",en:"Black",color:"#1C1C1C"},{name:"เทา",en:"Grey",color:"#8E8E8E"},{name:"Pistachio",en:"Pistachio",color:"#A8C47A"}],D=[{day:"Day 1 · เสาร์ 26 ธ.ค.",title:"Airport Chic",score:"9.5/10",color:"var(--red)",why:"ดูกระชับ สะอาด · ยีนส์ไม่ค่อยเห็นคราบตอนเดินทาง · ใส่ขึ้นเครื่องเพื่อประหยัดที่ในกระเป๋า",items:["เสื้อไหมพรมสีกรมท่า","กางเกงยีนส์ขากว้างซักฟอกสีฟ้าอ่อน","เสื้อคลุม / คาร์ดิแกนสีเทา","กระเป๋า Carlyn Cozy M – Grey","รองเท้า ASICS"],svg:`<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="28" y="42" width="28" height="20" rx="9" fill="#8E8E8E"/>
      <rect x="144" y="42" width="28" height="20" rx="9" fill="#8E8E8E"/>
      <path d="M56 40 L44 54 L48 122 L96 126 L96 46 Z" fill="#8E8E8E"/>
      <path d="M144 40 L156 54 L152 122 L104 126 L104 46 Z" fill="#8E8E8E"/>
      <rect x="38" y="42" width="28" height="20" rx="8" fill="#1B365D"/>
      <rect x="134" y="42" width="28" height="20" rx="8" fill="#1B365D"/>
      <rect x="62" y="34" width="76" height="72" rx="9" fill="#1B365D"/>
      <ellipse cx="100" cy="34" rx="15" ry="9" fill="#f7f1e6"/>
      <path d="M64 106 L136 106 L152 206 L104 206 L100 142 L96 206 L48 206 Z" fill="#7FA8C9"/>
      <rect x="64" y="106" width="72" height="9" rx="2" fill="#6E97B8"/>
      <g transform="translate(6,150)"><path d="M10 18 C8 7 16 3 28 3 C40 3 48 7 46 18 L49 50 C49 56 7 56 7 50 Z" fill="#8E8E8E"/></g>
      <g transform="translate(126,196) scale(0.95)"><ellipse cx="28" cy="21" rx="26" ry="6" fill="#C9C3B6"/><path d="M6 18 C8 10 16 7 28 7 C40 7 50 10 52 16 C40 15 18 15 6 18 Z" fill="#F4F0E8" stroke="#C9C3B6"/></g>
    </svg>`},{day:"Day 2 · อาทิตย์ 27 ธ.ค. · USS แล้วต่อ Harry Potter",title:"Playful / Magical Preppy",score:"10/10",color:"var(--green)",why:"สีสว่าง น่ารัก เปลี่ยนเป็นลุคแฮร์รี่พอตเตอร์ได้ง่าย · ผ้าพันคาสวมเฉพาะช่วง Harry Potter",items:["เสื้อไหมพรมปักลาย Pomelo สีครีม","หลัก: กระโปรงเทนนิสจีบสีครีม","กระเป๋า Carlyn Cozy M – Grey","รองเท้า ASICS + ถุงเท้าขาว","ผ้าพันคอลายบ้าน Gryffindor เฉพาะช่วง Harry Potter"],alt:"สำรองกระโปรง: กระโปรงบอลลูนสีดำ · แพ็กแค่ 1 ตัว เลือกตัวหลักสีครีม",svg:`<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="40" y="34" width="26" height="18" rx="8" fill="#F0E4C8" stroke="#D9C9A4"/>
      <rect x="134" y="34" width="26" height="18" rx="8" fill="#F0E4C8" stroke="#D9C9A4"/>
      <rect x="62" y="26" width="76" height="68" rx="9" fill="#F0E4C8" stroke="#D9C9A4"/>
      <path d="M62 94 L138 94 L154 160 L46 160 Z" fill="#F0E4C8" stroke="#D9C9A4"/>
      <g stroke="#D9C9A4" fill="none"><path d="M76 102 L68 160"/><path d="M100 102 L100 160"/><path d="M124 102 L132 160"/></g>
      <g transform="translate(154,14) rotate(10)"><rect width="22" height="80" rx="3" fill="#8E1D2C"/><g fill="#E0B422"><rect y="10" width="22" height="6"/><rect y="26" width="22" height="6"/><rect y="42" width="22" height="6"/><rect y="58" width="22" height="6"/></g></g>
      <g transform="translate(4,148)"><path d="M8 16 C6 6 14 2 24 2 C34 2 42 6 40 16 L42 44 C42 49 6 49 6 44 Z" fill="#8E8E8E"/></g>
    </svg>`},{day:"Day 3 · จันทร์ 28 ธ.ค.",title:"Elegant City Girl",score:"10/10",color:"var(--mustard)",why:"ลุคเรียบหรูของทริป · เข้ากับบรันช์ Dearborn แล้วต่อไป Jewel และเที่ยวบินไปภูเก็ต",items:["เสื้อไหมพรมดำกระดุมทอง","กางเกงยีนส์ขายาวสีขาว","แว่นกันแดด","กระเป๋าสะพาย Labella Tago – Pistachio","รองเท้า ASICS"],svg:`<svg viewBox="0 0 200 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="38" y="40" width="28" height="20" rx="8" fill="#1C1C1C"/>
      <rect x="134" y="40" width="28" height="20" rx="8" fill="#1C1C1C"/>
      <rect x="62" y="32" width="76" height="76" rx="9" fill="#1C1C1C"/>
      <g fill="#C9A227"><circle cx="100" cy="58" r="3.2"/><circle cx="100" cy="74" r="3.2"/><circle cx="100" cy="90" r="3.2"/></g>
      <path d="M64 108 L136 108 L148 210 L106 210 L100 152 L94 210 L52 210 Z" fill="#FFFCF7" stroke="#E4D9C8"/>
      <g transform="translate(6,118)"><path d="M8 24 H42 L44 62 H6 Z" fill="#A8C47A"/></g>
      <g transform="translate(140,16)"><ellipse cx="12" cy="20" rx="11" ry="8" fill="#2a2a2a"/><ellipse cx="38" cy="20" rx="11" ry="8" fill="#2a2a2a"/><path d="M23 20 H27" stroke="#1C1C1C" stroke-width="2"/></g>
    </svg>`}],P=[{id:"clothes",title:"เสื้อผ้าตามลุค",items:["เสื้อไหมพรมสีกรมท่า (วัน 1)","เสื้อไหมพรมปักลาย Pomelo สีครีม (วัน 2)","เสื้อไหมพรมดำกระดุมทอง (วัน 3)","เสื้อคลุม / คาร์ดิแกนสีเทา (วัน 1 · ใส่ในที่แอร์ได้)","กางเกงยีนส์ขากว้างสีฟ้าอ่อน (วัน 1)","กางเกงยีนส์ขายาวสีขาว (วัน 3)","กระโปรงเทนนิสจีบสีครีม (วัน 2) หรือกระโปรงบอลลูนสีดำ — แพ็ก 1 ตัว","กระเป๋า Carlyn Cozy M – Grey (วัน 1–2)","กระเป๋าสะพาย Labella Tago – Pistachio (วัน 3)","รองเท้า ASICS (ใช้ทั้งทริป · ใส่ขึ้นเครื่องวันที่ 1)","ถุงเท้า 3 คู่ (วันที่ 2 ใช้คู่ขาว)","แว่นกันแดด (วัน 3)","ผ้าพันคอลายบ้าน Gryffindor (ใส่เฉพาะช่วง Harry Potter)","เสื้อผ้าภูเก็ต + ชุดว่ายน้ำ 28–30 ธ.ค."]},{id:"trip",title:"เตรียมทริป",items:["พาสปอร์ตอายุเหลืออย่างน้อย 6 เดือนนับจากวันที่ถึงสิงคโปร์","SG Arrival Card ยื่นได้ 24–26 ธ.ค. (ทั้งสองคน)","กระเป๋าถือไม่เกิน 8 กก. และขนาดไม่เกิน 54×38×23 ซม.","เงินสด SGD เทียบเท่าประมาณ 2,000–4,000 บาท สำหรับร้านเล็ก","บัตรเครดิต / เดบิตแบบแตะ + เปิดใช้ต่างประเทศ","หัวแปลงปลั๊ก Type G","พาวเวอร์แบงก์ใส่กระเป๋าถือ","ยาที่ต้องใช้","ร่มพับ สำหรับฝนเดือนธันวาคม","ชุดนอน / ชุดชั้นใน","eSIM หรือโรมมิ่งสิงคโปร์และภูเก็ต","แคปตั๋วที่จองแล้วเก็บในเครื่อง โดยไม่ต้องส่งต่อรหัสส่วนตัว"]},{id:"before",title:"ก่อนบิน",items:["ซื้อตั๋ว teamLab Future World รอบ 16:30","ตัดสินใจตั๋ว Gardens by the Bay / Christmas Wonderland","เช็กอินออนไลน์ Scoot TR609 และ TR652","เช็กอินออนไลน์ Thai Vietjet VZ311","ชาร์จมือถือ กล้อง และพาวเวอร์แบงก์คืน 25 ธ.ค.","ถึงสุวรรณภูมิประมาณ 06:45 ของวันที่ 26 ธ.ค."]}],v=[{id:"overview",label:"ภาพรวม & การจอง"},{id:"d26",label:"26 ธ.ค."},{id:"d27",label:"27 ธ.ค."},{id:"d28",label:"28 ธ.ค."},{id:"phuket",label:"29–30 ธ.ค."},{id:"prep",label:"Outfits & เตรียมตัว"},{id:"history",label:"ประวัติเวอร์ชัน"}],S="duckling-trip-checklist-v8";function l(e){return e==="booked"?'<span class="badge ok">จองแล้ว ✓</span>':e==="decide"?'<span class="badge decide">รอตัดสินใจ</span>':'<span class="badge wait">ยังไม่จอง</span>'}function A(e,a){return`<article class="stop" style="--c:${a}">
    <div class="time">${e.time}</div>
    <div>
      <div class="row-between">
        <h3>${e.title}</h3>
        ${e.badge?l(e.badge):""}
      </div>
      <p>${e.body}</p>
      ${e.backup?`<p class="backup">สำรอง · ${e.backup}</p>`:""}
      ${e.maps?n(e.maps):""}
    </div>
  </article>`}function m(e,a,r){return`<section class="panel" id="panel-${e.id}" data-panel="${e.id}">
    <p class="kicker">${e.kicker}</p>
    <h1 class="page-title">${e.title}</h1>
    <p class="lede">${e.lede}</p>
    <figure class="photo">
      <img src="${e.image}" alt="${e.imageAlt}" width="900" height="900" />
    </figure>
    <div class="note"><strong>วันนี้ใส่</strong> ${e.look}</div>
    <div class="route">
      <div class="lbl">เส้นทาง</div>
      <div class="chips">${e.route.map((t,i)=>`${i?'<span class="arr">›</span>':""}<span class="chip">${t}</span>`).join("")}</div>
    </div>
    <div class="timeline">${e.stops.map(t=>A(t,e.color)).join("")}</div>
    ${e.id==="d27"?M():""}
    <div class="section">
      <h2>จำไว้วันนี้</h2>
      ${e.tips.map(t=>`<div class="bluebox">${t}</div>`).join("")}
    </div>
    ${d(a,r)}
  </section>`}function M(){return`<div class="section">
    <h2>แผนที่เส้นทาง Sentosa</h2>
    <figure class="photo">
      <img src="./img/day2-route-map-v7.png" alt="แผนที่เส้นทางวันที่ 2 จากฉบับ v7" width="1200" height="1600" />
      <figcaption>แผนที่จากฉบับ v7 · แพลนปัจจุบันกลับด้วย Sentosa Express และ MRT ไม่ได้นั่งกระเช้าขากลับ</figcaption>
    </figure>
    <div class="card">
      <h3>สรุปค่าตั๋ว Sentosa ที่จองแล้ว</h3>
      <div class="cost">
        ${f.map(e=>`<div class="cost-row"><span>${e.label}</span><span>${e.value}</span></div>`).join("")}
      </div>
    </div>
  </div>`}function d(e,a){return`<div class="day-nav">
    ${e?`<button type="button" data-go="${e}">← ก่อนหน้า</button>`:"<span></span>"}
    ${a?`<button type="button" data-go="${a}">ถัดไป →</button>`:"<span></span>"}
  </div>`}function x(){return`<section class="panel active" id="panel-overview" data-panel="overview">
    <figure class="hero">
      <img src="./img/cover.jpg" alt="ปกภาพวาดคู่เดินทางที่สิงคโปร์" width="900" height="1200" />
      <div class="hero-copy">
        <p class="kicker">Duckling Holiday · ${c.version}</p>
        <h1>นัดดา & พี่โจ้<br />สิงคโปร์และภูเก็ต</h1>
        <p>${c.dates} · อัปเดต ${c.date}</p>
      </div>
    </figure>
    <p class="lede">สมุดทริปฉบับล่าสุด เปิดบนมือถือได้ และแชร์ลิงก์เดียวให้พี่โจ้ แพลนเก่าดูได้ที่แท็บประวัติเวอร์ชัน</p>
    <div class="grid-3">
      <article class="card"><p class="kicker">สิงคโปร์</p><h3>26–28 ธ.ค.</h3><p class="meta">The Clan Hotel · Jewel · Sentosa</p></article>
      <article class="card"><p class="kicker">ภูเก็ต</p><h3>28–30 ธ.ค.</h3><p class="meta">IndoChine แล้วต่อ Courtyard Phuket Town</p></article>
      <article class="card"><p class="kicker">กระเป๋า</p><h3>ถือขึ้นเครื่อง</h3><p class="meta">ทุกขาเป็นกระเป๋าถือ · ขาไปแนะนำไม่เกิน 8 กก.</p></article>
    </div>

    <div class="section">
      <h2>เที่ยวบิน</h2>
      <div class="grid">
        ${C.map(e=>`<article class="flight">
          <div class="row-between"><h3>${e.airline} ${e.code}</h3>${l(e.status)}</div>
          <p>${e.when} · ${e.route}</p>
          <p class="meta">${[e.craft,e.seats,e.bags].filter(Boolean).join(" · ")}</p>
          ${n(e.maps,"แผนที่สนามบิน")}
        </article>`).join("")}
      </div>
    </div>

    <div class="section">
      <h2>ที่พัก</h2>
      <div class="grid">
        ${w.map(e=>`<article class="hotel">
          <div class="row-between"><h3>${e.name}</h3>${l(e.status)}</div>
          <p>${e.city}</p>
          <p class="meta">${e.detail}</p>
          <p>${e.notes}</p>
          ${n(e.maps)}
        </article>`).join("")}
      </div>
    </div>

    <div class="section">
      <h2>สถานะการจอง</h2>
      <div class="grid">
        ${k.map(e=>`<article class="card">
          <div class="row-between"><h3>${e.item}</h3>${l(e.status)}</div>
          <p>${e.when}</p>
          <p class="meta">${e.provider} · ${e.price}</p>
        </article>`).join("")}
      </div>
    </div>

    <figure class="photo">
      <img src="./img/map.jpg" alt="แผนที่ภาพวาดเส้นทางสิงคโปร์และภูเก็ต" width="1200" height="800" loading="lazy" />
      <figcaption>ภาพประกอบเส้นทาง ไม่ได้ตามสเกล · ใช้ปุ่มแผนที่ในแต่ละจุดเพื่อนำทางจริง</figcaption>
    </figure>
    ${d(null,"d26")}
  </section>`}function E(){return`<section class="panel" id="panel-phuket" data-panel="phuket">
    <p class="kicker">Day 4–5 · อังคาร 29 – พุธ 30 ธ.ค. 2026</p>
    <h1 class="page-title">ภูเก็ต · ย้ายที่พัก แล้วบินกลับ</h1>
    <p class="lede">คืน 28 พัก IndoChine · คืน 29 ย้ายไป Courtyard Phuket Town · กลับกรุงเทพฯ ด้วย VZ311</p>
    <figure class="photo">
      <img src="${s.image}" alt="${s.imageAlt}" width="900" height="900" />
    </figure>
    <div class="grid">
      ${s.lodging.map(e=>`<article class="hotel">
        <div class="row-between"><h3>${e.name}</h3>${l("booked")}</div>
        <p>${e.when}</p>
        <p class="meta">${e.detail}</p>
        ${n(e.maps)}
      </article>`).join("")}
    </div>
    <div class="section">
      <h2>บันทึกจากฉบับ v4</h2>
      ${s.notes.map(e=>`<div class="note">${e}</div>`).join("")}
      <div class="grid-2">
        <article class="card"><h3>เมืองเก่าภูเก็ต</h3><p class="meta">เดินถนนถลาง ซอยรมณีย์ และคาเฟ่ตึกเก่าได้ถ้ามีเวลา</p>${n("Phuket Old Town Thalang Road")}</article>
        <article class="card"><h3>จุดชมวิวเขารัง</h3><p class="meta">ไม่เสียค่าเข้า · ช่วงเย็นเห็นเมืองและอ่าว</p>${n("Khao Rang Viewpoint Phuket")}</article>
      </div>
    </div>
    <article class="flight">
      <div class="row-between"><h3>${s.flight.title}</h3>${l("booked")}</div>
      <p>${s.flight.body}</p>
      ${n(s.flight.maps,"แผนที่สนามบินภูเก็ต")}
    </article>
    ${d("d28","prep")}
  </section>`}function R(){return`<section class="panel" id="panel-prep" data-panel="prep">
    <p class="kicker">Outfits & เตรียมตัว</p>
    <h1 class="page-title">ลุค 3 วัน และเช็กลิสต์</h1>
    <p class="lede">สีจากเสื้อผ้าจริง ไม่มีสีไวน์ · ติ๊กเช็กลิสต์แล้วระบบจำไว้ในเครื่องนี้</p>
    <figure class="photo">
      <img src="./img/packing.jpg" alt="ภาพวาดการจัดกระเป๋าเดินทาง" width="900" height="900" />
    </figure>
    <div class="palette">
      ${T.map(e=>`<div class="swatch"><i style="background:${e.color}"></i>${e.name}<div class="meta">${e.en}</div></div>`).join("")}
    </div>
    <div class="grid">
      ${D.map(e=>`<article class="look" style="--c:${e.color}">
        <div class="look-art">${e.svg}</div>
        <div class="look-body">
          <p class="tag">${e.day}</p>
          <h3>${e.title} <span class="score">${e.score}</span></h3>
          <p>${e.why}</p>
          <ul>${e.items.map(a=>`<li>${a}</li>`).join("")}</ul>
          ${e.alt?`<p class="meta">${e.alt}</p>`:""}
        </div>
      </article>`).join("")}
    </div>
    <div class="section">
      <h2>เช็กลิสต์</h2>
      <div class="progress" aria-hidden="true"><span id="progress-bar"></span></div>
      <p class="meta" id="progress-label">ยังไม่ได้ติ๊ก</p>
      ${P.map(e=>`<article class="check-card">
        <h3>${e.title}</h3>
        <ul class="check-list">
          ${e.items.map((a,r)=>`<li><label><input type="checkbox" data-check="${`${e.id}-${r}`}" /><span>${a}</span></label></li>`).join("")}
        </ul>
      </article>`).join("")}
    </div>
    <div class="okbox"><strong>ภูเก็ตต่อจากบิน</strong> TR652 ถึง 19:20 · คืน 28 ที่ IndoChine · คืน 29 ที่ Courtyard Phuket Town · กระเป๋าถือทุกขา</div>
    ${d("phuket","history")}
  </section>`}function H(){return`<section class="panel" id="panel-history" data-panel="history">
    <p class="kicker">ประวัติเวอร์ชัน</p>
    <h1 class="page-title">จากสมุดเล่มแรกถึงฉบับปัจจุบัน</h1>
    <p class="lede">เปิดดูว่าแต่ละฉบับเปลี่ยนอะไร และเทียบแพลนเก่ากับฉบับ v8 ได้โดยไม่ต้องเปิดไฟล์หลายชุด</p>
    <div class="history-list">
      ${$.map(e=>`<article class="history-card">
        <div class="row-between">
          <div>
            <p class="kicker">${e.date}</p>
            <h3>${e.title}</h3>
          </div>
          <span class="badge ${e.current?"now":"decide"}">${e.badge}</span>
        </div>
        <p><strong>เปลี่ยนอะไรบ้าง</strong></p>
        <ul class="changes">${e.changes.map(a=>`<li>${a}</li>`).join("")}</ul>
        <button class="toggle" type="button" data-snap="${e.id}" aria-expanded="false">ดูแพลนฉบับนี้</button>
        <div class="snapshot" id="snap-${e.id}">
          ${e.snapshot.map(a=>`<div class="snap-day"><h4>${a.day}</h4><ol>${a.items.map(r=>`<li>${r}</li>`).join("")}</ol></div>`).join("")}
        </div>
      </article>`).join("")}
    </div>
    ${d("prep",null)}
  </section>`}function B(){const e=document.querySelector("#app");e.innerHTML=`
    <div class="chrome">
      <header class="app-header">
        <div class="header-row">
          <div class="brand">
            <img src="./img/cover.jpg" alt="" width="42" height="42" />
            <div>
              <strong>Duckling Holiday</strong>
              <span>ฉบับ ${c.version} · ${c.date}</span>
            </div>
          </div>
          <div class="header-actions">
            <button class="share-btn" type="button" id="share-btn">แชร์ลิงก์</button>
          </div>
        </div>
      </header>
      <div class="tabs-wrap">
        <nav class="tabs" aria-label="เมนูทริป">
          ${v.map(a=>`<button class="tab" type="button" role="tab" data-tab="${a.id}" aria-selected="${a.id==="overview"}">${a.label}</button>`).join("")}
        </nav>
      </div>
    </div>
    <main id="main">
      ${x()}
      ${m(h.d26,"overview","d27")}
      ${m(h.d27,"d26","d28")}
      ${m(h.d28,"d27","phuket")}
      ${E()}
      ${R()}
      ${H()}
      <p class="footer-note">เวลาเดินทางเป็นค่าประมาณ · ตรวจเวลาเปิดร้านอีกครั้งหน้างาน · ไม่มีรหัสจองหรือข้อมูลติดต่อในหน้านี้</p>
    </main>
    <div class="toast" id="toast" role="status"></div>
  `}function u(e){const a=v.some(t=>t.id===e)?e:"overview";document.querySelectorAll(".panel").forEach(t=>{t.classList.toggle("active",t.dataset.panel===a)}),document.querySelectorAll(".tab").forEach(t=>{t.setAttribute("aria-selected",String(t.dataset.tab===a))});const r=document.querySelector(`.tab[data-tab="${a}"]`);r==null||r.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"}),history.replaceState(null,"",`#${a}`),window.scrollTo({top:0,behavior:"smooth"})}function L(){try{return JSON.parse(localStorage.getItem(S)||"{}")}catch{return{}}}function G(e){localStorage.setItem(S,JSON.stringify(e))}function y(){const e=[...document.querySelectorAll("[data-check]")],a=e.filter(o=>o.checked).length,r=document.querySelector("#progress-bar"),t=document.querySelector("#progress-label");if(!r||!t)return;const i=e.length?Math.round(a/e.length*100):0;r.style.width=`${i}%`,t.textContent=`ติ๊กแล้ว ${a} จาก ${e.length} ข้อ`}function g(e){const a=document.querySelector("#toast");a.textContent=e,a.classList.add("show"),setTimeout(()=>a.classList.remove("show"),1800)}function V(){document.querySelectorAll("[data-tab], [data-go]").forEach(a=>{a.addEventListener("click",()=>u(a.dataset.tab||a.dataset.go))}),document.querySelectorAll("[data-snap]").forEach(a=>{a.addEventListener("click",()=>{const t=document.querySelector(`#snap-${a.dataset.snap}`).classList.toggle("open");a.setAttribute("aria-expanded",String(t)),a.textContent=t?"ซ่อนแพลนฉบับนี้":"ดูแพลนฉบับนี้"})});const e=L();document.querySelectorAll("[data-check]").forEach(a=>{a.checked=!!e[a.dataset.check],a.addEventListener("change",()=>{e[a.dataset.check]=a.checked,G(e),y()})}),y(),document.querySelector("#share-btn").addEventListener("click",async()=>{const a=location.href.split("#")[0];try{navigator.share?await navigator.share({title:"Duckling Holiday",text:"สมุดทริปสิงคโปร์และภูเก็ต ฉบับล่าสุด",url:a}):(await navigator.clipboard.writeText(a),g("คัดลอกลิงก์แล้ว"))}catch{g("แชร์ไม่สำเร็จ ลองคัดลอกจากแถบที่อยู่")}}),window.addEventListener("hashchange",()=>u(location.hash.replace("#",""))),u(location.hash.replace("#","")||"overview")}B();V();
