/* muve prototype — protocol template catalog (2.5). Routine shape matches the
   program builder (name · loc · days · ex[{n,sets,val,m,rest,tip}]) so a template
   loads straight into builder.html?tpl=<id>. Throwaway seed data. */
window.TEMPLATES = [
  { id:'knee-p2', name:'Knee rehab — Phase 2', region:'Knee', phase:'Phase 2 · strength',
    goal:'Rebuild quad strength & single-leg control', uses:14, last:'2 days ago',
    routines:[
      { name:'Routine A', loc:'home', days:['Mon','Wed','Fri'], ex:[
        {n:'Straight-leg raises', sets:3, val:12, m:'reps', rest:30, tip:'Keep your lower back flat — no arching.'},
        {n:'Wall sits', sets:3, val:30, m:'hold', rest:45, tip:''} ]},
      { name:'Routine B', loc:'home', days:['Tue','Sat'], ex:[
        {n:'Single-leg balance', sets:2, val:30, m:'hold', rest:30, tip:'Stay near a wall for safety.'},
        {n:'Mini squats', sets:3, val:10, m:'reps', rest:45, tip:''} ]},
      { name:'Clinic session', loc:'clinic', days:['Tue'], ex:[
        {n:'Leg press', sets:3, val:10, m:'reps', rest:60, tip:'We’ll set the load together.'} ]},
    ]},
  { id:'acl-early', name:'ACL post-op — early', region:'Knee', phase:'Weeks 0–2',
    goal:'Restore extension, quad activation, calm swelling', uses:9, last:'1 week ago',
    routines:[
      { name:'Daily activation', loc:'home', days:['Mon','Tue','Wed','Thu','Fri','Sat','Sun'], ex:[
        {n:'Quad sets', sets:3, val:10, m:'hold', rest:20, tip:'Push the back of the knee down into the bed.'},
        {n:'Heel slides', sets:3, val:12, m:'reps', rest:20, tip:''},
        {n:'Ankle pumps', sets:3, val:20, m:'reps', rest:15, tip:''} ]},
    ]},
  { id:'shoulder-p1', name:'Rotator cuff — Phase 1', region:'Shoulder', phase:'Phase 1 · isometrics',
    goal:'Pain-free isometrics & scapular control', uses:11, last:'yesterday',
    routines:[
      { name:'Isometrics', loc:'home', days:['Mon','Wed','Fri'], ex:[
        {n:'Isometric external rotation', sets:3, val:20, m:'hold', rest:30, tip:'Elbow tucked to your side.'},
        {n:'Scapular squeeze', sets:3, val:10, m:'reps', rest:30, tip:''} ]},
      { name:'Mobility', loc:'home', days:['Tue','Thu'], ex:[
        {n:'Pendulum swings', sets:2, val:30, m:'hold', rest:20, tip:'Let the arm hang and relax.'} ]},
    ]},
  { id:'ankle-rts', name:'Ankle sprain — return to sport', region:'Ankle', phase:'Phase 3 · loading',
    goal:'Restore hop confidence & proprioception', uses:6, last:'3 weeks ago',
    routines:[
      { name:'Loading', loc:'home', days:['Mon','Wed','Fri'], ex:[
        {n:'Heel raises', sets:3, val:15, m:'reps', rest:45, tip:''},
        {n:'Single-leg balance', sets:3, val:40, m:'hold', rest:30, tip:'Progress to eyes closed.'} ]},
      { name:'Plyometrics', loc:'home', days:['Sat'], ex:[
        {n:'Hop and hold', sets:3, val:8, m:'reps', rest:60, tip:'Stick the landing for 2 seconds.'} ]},
    ]},
  { id:'lowback-core', name:'Low-back — core & mobility', region:'Back', phase:'Maintenance',
    goal:'Daily mobility + trunk endurance', uses:18, last:'today',
    routines:[
      { name:'Core', loc:'home', days:['Mon','Wed','Fri'], ex:[
        {n:'Bird dog', sets:3, val:8, m:'reps', rest:30, tip:'Move slowly — no hip rocking.'},
        {n:'Side plank', sets:3, val:20, m:'hold', rest:30, tip:''} ]},
      { name:'Mobility', loc:'home', days:['Tue','Thu','Sat'], ex:[
        {n:'Cat-cow', sets:2, val:10, m:'reps', rest:15, tip:''} ]},
    ]},
  { id:'hip-p1', name:'Hip replacement — Phase 1', region:'Hip', phase:'Weeks 1–4',
    goal:'Safe early ROM within precautions', uses:7, last:'5 days ago',
    routines:[
      { name:'Gentle ROM', loc:'home', days:['Mon','Tue','Wed','Thu','Fri'], ex:[
        {n:'Glute sets', sets:3, val:10, m:'hold', rest:20, tip:'Squeeze without holding your breath.'},
        {n:'Seated marching', sets:3, val:12, m:'reps', rest:30, tip:'Stay within hip precautions.'} ]},
      { name:'Clinic check', loc:'clinic', days:['Tue'], ex:[
        {n:'Assisted hip abduction', sets:2, val:10, m:'reps', rest:45, tip:''} ]},
    ]},
];
