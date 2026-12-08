# ShweNaeThit Myanmar Invitation Studio

မြန်မာ့ရိုးရာမင်္ဂလာဖိတ်စာဒီဇိုင်းနှစ်မျိုးကို ကြည့်ရှု၊ စိတ်ကြိုက်ပြင်ဆင်၊ လင့်ခ်မျှဝေ၊ print/PDF ထုတ်နိုင်သော static website ဖြစ်သည်။

## Website

GitHub Pages ဖြင့် `main` branch သို့ပြောင်းလဲမှုတင်တိုင်း website ကို အလိုအလျောက် publish လုပ်ရန် workflow ထည့်ထားသည်။ ပထမအကြိမ် publish လုပ်ရာတွင် repository ၏ **Settings → Pages → Build and deployment → Source** ကို **GitHub Actions** ဟုရွေးပါ။

## အသုံးပြုပုံ

1. `index.html` ကိုဖွင့်ပြီး ဖိတ်စာ collection ကိုရွေးပါ။
2. ဖိတ်စာစာသားကိုပြင်ဆင်ရန် `စာသားပြင်ရန်` ကိုနှိပ်ပြီး စာသားပေါ်တွင်နှိပ်၍ ပြင်ပါ။
3. `သိမ်းရန်` ဖြင့် လက်ရှိ browser ထဲတွင်သိမ်းပါ။ `မူလစာသား` ဖြင့် ပြန်စနိုင်သည်။
4. Print/PDF ထုတ်ရန် print ခလုတ်ကိုသုံးပါ။

Browser ထဲသိမ်းထားသော စာသားသည် ထို browser/device ထဲမှာပဲရှိပြီး အခြားဖုန်းသို့ အလိုအလျောက်မမျှဝေပါ။

## ပါဝင်သည့်ဒီဇိုင်းများနှင့် လုပ်ဆောင်ချက်များ

- Wedding: Midnight Silver နှင့် Crimson Gold — မြန်မာ့ရိုးရာအလှဆင်ပုံ နောက်ခံအသစ်များ
- အမည်၊ မိဘအမည်၊ ရက်စွဲ၊ အချိန်၊ နေရာနှင့် ဖိတ်ကြားစာသားများကို live preview ဖြင့်ပြင်နိုင်ခြင်း
- ဖြည့်ထားသောစာသားများ ပါဝင်သည့် share link၊ browser ထဲတွင်အလိုအလျောက်သိမ်းခြင်းနှင့် Print/PDF

## Local preview

Project folder မှ `python3 -m http.server 8000` ကို run ပြီး `http://localhost:8000` ကို browser မှဖွင့်ပါ။
