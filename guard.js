// 🔒 حارس اشتراك الدفتر
(async function(){
  try{
    let client = null;
    if(typeof supabaseClient !== 'undefined' && supabaseClient) client = supabaseClient;
    else if(typeof window.supabaseClient !== 'undefined' && window.supabaseClient) client = window.supabaseClient;
    if(!client){
      await new Promise(r => setTimeout(r, 1000));
      if(typeof supabaseClient !== 'undefined' && supabaseClient) client = supabaseClient;
    }
    if(!client) return;
    const { data: { user } } = await client.auth.getUser();
    if(!user){ location.href = 'login.html'; return; }
    if((user.email||'').toLowerCase().trim() === 'anwar.abrash@gmail.com') return;
    let { data: sub } = await client.from('subscriptions').select('*').eq('user_id', user.id).eq('app','daftar').order('created_at',{ascending:false}).limit(1).maybeSingle();
    let needPay = false;
    if(!sub) needPay = true;
    else if(sub.status !== 'active') needPay = true;
    else if(sub.plan && !String(sub.plan).includes('lifetime') && sub.end_date && sub.end_date < new Date().toISOString().substring(0,10)) needPay = true;
    if(needPay){ location.href = 'admin.html?app=daftar'; }
  }catch(e){}
})();