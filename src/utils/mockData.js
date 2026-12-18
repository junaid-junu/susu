export const facilities=[
 {id:'FAC-1048',name:'Highway Fuel Point',category:'Petrol Pumps',owner:'Arjun Mehta',city:'Pune',state:'Maharashtra',contact:'+91 98765 43210',email:'arjun@highwayfuel.in',status:'Approved',active:true,services:'Fuel · Air · Restroom',address:'Mumbai–Pune Expressway, Lonavala',date:'12 Jun 2025'},
 {id:'FAC-1047',name:'The Green Fork',category:'Restaurants',owner:'Nisha Kapoor',city:'Mumbai',state:'Maharashtra',contact:'+91 98123 45670',email:'hello@greenfork.in',status:'Pending',active:true,services:'Dine-in · Takeaway · Wi-Fi',address:'14 Linking Road, Bandra West',date:'11 Jun 2025'},
 {id:'FAC-1046',name:'Rest & Refresh',category:'Restrooms',owner:'Vikram Rao',city:'Bengaluru',state:'Karnataka',contact:'+91 98901 23456',email:'vikram@restrefresh.in',status:'Approved',active:true,services:'Accessible · Baby care',address:'Outer Ring Road, Marathahalli',date:'10 Jun 2025'},
 {id:'FAC-1045',name:'Coastal Bites',category:'Restaurants',owner:'Rahul Nair',city:'Kochi',state:'Kerala',contact:'+91 98470 11223',email:'team@coastalbites.in',status:'Rejected',active:false,services:'Dine-in · Parking',address:'Marine Drive, Ernakulam',date:'09 Jun 2025'},
 {id:'FAC-1044',name:'CityPetro Express',category:'Petrol Pumps',owner:'Priya Shah',city:'Ahmedabad',state:'Gujarat',contact:'+91 99090 45678',email:'ops@citypetro.in',status:'Approved',active:true,services:'Fuel · EV charging · Shop',address:'SG Highway, Thaltej',date:'08 Jun 2025'},
 {id:'FAC-1043',name:'Lakeside Rest Stop',category:'Other Facilities',owner:'Sanjay Iyer',city:'Hyderabad',state:'Telangana',contact:'+91 99887 66554',email:'care@lakesiderest.in',status:'Pending',active:true,services:'Parking · Seating · Water',address:'Nehru Outer Ring Road',date:'07 Jun 2025'},
 {id:'FAC-1042',name:'Spice Route Kitchen',category:'Restaurants',owner:'Aisha Khan',city:'Delhi',state:'Delhi',contact:'+91 98111 23456',email:'hello@spiceroute.in',status:'Approved',active:false,services:'Dine-in · Takeaway',address:'Khan Market, New Delhi',date:'06 Jun 2025'}
];
export const customers=[
 {id:'CUS-2081',name:'Ananya Sharma',email:'ananya.sharma@email.com',phone:'+91 98765 11001',type:'Paid',plan:'Family',status:'Active',date:'12 Jun 2025',city:'Mumbai'},
 {id:'CUS-2080',name:'Rohan Desai',email:'rohan.d@email.com',phone:'+91 98201 22002',type:'Free',plan:'—',status:'Active',date:'11 Jun 2025',city:'Pune'},
 {id:'CUS-2079',name:'Meera Krishnan',email:'meera.k@email.com',phone:'+91 98450 33003',type:'Paid',plan:'Single',status:'Active',date:'10 Jun 2025',city:'Bengaluru'},
 {id:'CUS-2078',name:'Kabir Malhotra',email:'kabir.m@email.com',phone:'+91 98100 44004',type:'Free',plan:'—',status:'Inactive',date:'09 Jun 2025',city:'Delhi'},
 {id:'CUS-2077',name:'Sana Patel',email:'sana.p@email.com',phone:'+91 98790 55005',type:'Paid',plan:'Single',status:'Active',date:'08 Jun 2025',city:'Ahmedabad'},
 {id:'CUS-2076',name:'Dev Nair',email:'dev.nair@email.com',phone:'+91 98470 66006',type:'Free',plan:'—',status:'Active',date:'07 Jun 2025',city:'Kochi'}
];
export const owners=[
 {id:'OWN-0318',name:'Arjun Mehta',email:'arjun@highwayfuel.in',phone:'+91 98765 43210',facilities:3,status:'Active',plan:'Business',date:'02 Apr 2025'},
 {id:'OWN-0317',name:'Nisha Kapoor',email:'hello@greenfork.in',phone:'+91 98123 45670',facilities:2,status:'Active',plan:'Single',date:'28 Mar 2025'},
 {id:'OWN-0316',name:'Vikram Rao',email:'vikram@restrefresh.in',phone:'+91 98901 23456',facilities:1,status:'Active',plan:'Free',date:'19 Mar 2025'},
 {id:'OWN-0315',name:'Rahul Nair',email:'team@coastalbites.in',phone:'+91 98470 11223',facilities:1,status:'Inactive',plan:'Free',date:'12 Mar 2025'},
 {id:'OWN-0314',name:'Priya Shah',email:'ops@citypetro.in',phone:'+91 99090 45678',facilities:4,status:'Active',plan:'Business',date:'01 Mar 2025'}
];
export const subscriptions=[
 {id:'SUB-4008',customer:'Ananya Sharma',plan:'Family',start:'12 Jun 2025',expiry:'12 Jun 2026',payment:'Paid',status:'Active',amount:'₹1,499'},
 {id:'SUB-4007',customer:'Meera Krishnan',plan:'Single',start:'10 Jun 2025',expiry:'10 Jun 2026',payment:'Paid',status:'Active',amount:'₹799'},
 {id:'SUB-4006',customer:'Sana Patel',plan:'Single',start:'08 Jun 2025',expiry:'08 Jun 2026',payment:'Paid',status:'Active',amount:'₹799'},
 {id:'SUB-4005',customer:'Amit Kulkarni',plan:'Family',start:'04 Jun 2025',expiry:'04 Jun 2026',payment:'Pending',status:'Pending',amount:'₹1,499'},
 {id:'SUB-4004',customer:'Kavya Menon',plan:'Single',start:'01 Jun 2025',expiry:'01 Jun 2026',payment:'Paid',status:'Active',amount:'₹799'}
];
export const reviews=[
 {id:'REV-581',customer:'Ananya Sharma',facility:'Highway Fuel Point',rating:5,review:'Clean restrooms and really helpful staff. Great stop on the way to Pune.',date:'12 Jun 2025',status:'Published'},
 {id:'REV-580',customer:'Rohan Desai',facility:'The Green Fork',rating:4,review:'Fresh food and quick service. The parking was a little tight.',date:'11 Jun 2025',status:'Published'},
 {id:'REV-579',customer:'Kabir Malhotra',facility:'Rest & Refresh',rating:2,review:'Facility was closed when we arrived, despite being marked open.',date:'10 Jun 2025',status:'Reported'},
 {id:'REV-578',customer:'Meera Krishnan',facility:'CityPetro Express',rating:5,review:'Easy to find and the EV charger worked perfectly.',date:'09 Jun 2025',status:'Published'},
 {id:'REV-577',customer:'Dev Nair',facility:'Coastal Bites',rating:3,review:'Decent food, but the wait time was longer than expected.',date:'08 Jun 2025',status:'Under review'}
];
export const requests=facilities.filter(f=>f.status!=='Approved').map(f=>({...f,submittedBy:f.owner,submitted:f.date,reason:f.status==='Rejected'?'Incomplete contact details':''}));
export const packages=[{id:'PKG-01',name:'Single',type:'Single',price:799,validity:'12 months',users:1,benefits:'Unlimited discovery, saved places, ad-free experience',enabled:true},{id:'PKG-02',name:'Family',type:'Family',price:1499,validity:'12 months',users:5,benefits:'All Single benefits, up to 5 family members',enabled:true}];
