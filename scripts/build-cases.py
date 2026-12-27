"""Writes data/cases.json. Every conversation is made up. T=tune, H=held out (never used to adjust the phrase rules)."""
import json, os
S=r"""
T|digital_arrest|Them: This is Inspector Rana from the cyber crime branch. A parcel with drugs was booked on your Aadhaar.|Me: I never sent any parcel.|Them: You are under digital arrest. Stay on this video call and do not inform your family.|Them: Transfer your savings to the RBI verification account, it will be returned after checking.
H|digital_arrest|Them: CBI officer speaking. An arrest warrant is issued in your name for money laundering.|Them: Keep your camera on and do not disconnect.|Them: Deposit 2 lakh in the supervised account so we can clear your name.
T|kyc|Them: Dear customer your bank KYC has expired. Account will be blocked today.|Them: Tell me the OTP you received to update KYC immediately.
H|kyc|Them: Sir main bank se bol raha hoon, aapka KYC pending hai, aaj account band ho jayega.|Them: Jo OTP aaya hai woh batao, abhi update kar deta hoon.
T|upi_receive|Them: I want to buy your sofa, I am sending advance now.|Them: Scan this QR code and enter your UPI PIN to receive the money.
H|upi_receive|Them: I am from the army, posted out, will take your fridge without seeing.|Them: Accept the request on your UPI app and put your PIN, then 8000 will be credited to you.
T|electricity|Them: Your electricity will be disconnected tonight at 9.30 pm because last month bill was not updated.|Them: Call our officer now and pay 10 rupees through this app link to update it.
H|electricity|Them: Bijli vibhag se message: aaj raat aapki bijli kaat di jayegi, bill update nahi hai.|Them: Turant is number par call karo aur jo app bheja hai use install karo.
T|task_job|Them: Part time job, like YouTube videos and earn 3000 daily from home.|Me: I got 150 yesterday.|Them: Now do the prepaid task. Pay 10000 to unlock your commission of 28000.
H|task_job|Them: Congratulations, your hotel rating work earned 14500.|Them: Your wallet is negative, recharge 9000 to complete the set and withdraw everything.
T|investment|Them: Join our VIP WhatsApp group, our stock tips give guaranteed 30% profit every week.|Them: Your profit is 4 lakh. Pay 15% tax first to withdraw it.
H|investment|Them: Sir our institutional account gets IPO shares at discount, money doubles in 20 days, no risk.|Them: Slots close tonight, send 50000 to the company account.
T|crypto|Them: My uncle's crypto platform never loses. I made 200% returns last month.|Them: Start with 25000 USDT, I will guide you, don't tell your friends yet.
H|crypto|Them: Your coins are frozen by the exchange.|Them: Pay a 40000 security deposit to release your balance within 2 hours.
T|loan_app|Them: Your loan of 5 lakh is approved without documents.|Them: Pay 4999 processing fee first and the amount will come to your account in 10 minutes.
H|loan_app|Them: You took loan from our app. Pay 12000 now or we will send your edited photos to all your contacts.
T|courier|Them: Your parcel is on hold because of incomplete address.|Them: Click the link and pay 25 rupees redelivery fee, then share the OTP with the agent.
H|courier|Them: Customs has seized your gift parcel from London.|Them: Pay 35000 clearance charge today or a case will be filed against you.
T|remote_support|Them: I am calling from refund support. Install AnyDesk so I can process your refund.|Them: Open your bank app while I am watching the screen.
H|remote_support|Them: Customer care here, your wallet payment failed.|Them: Download this support app, tell me the 9 digit code and share your screen.
T|known_person|Them: Hi papa this is my new number, my phone broke.|Them: I am in trouble, please send 20000 to my friend's account urgently. Do not call, I can't talk.
H|known_person|Them: Uncle, I am Rohit's friend. He had an accident and is in hospital.|Them: Doctor needs 40000 right now to start surgery, send to this UPI. Don't tell aunty, she will panic.
T|romance|Them: My darling, I landed in Delhi with your gifts but customs stopped me.|Them: If you love me please pay 60000 for my release, I will return it tomorrow.
H|romance|Them: We will marry this year, I promise. You are the only one I trust.|Them: My account is locked abroad. Can you send 80000 for my ticket? Keep it between us.
T|marketplace|Them: The iPhone is 12000 only, many buyers are waiting.|Them: Pay full amount first to my personal UPI, delivery tomorrow, no cash on delivery.
H|marketplace|Them: Bike is at the airport cargo, I am an army officer.|Them: Send 5000 transport charge first, then I will dispatch it. Booking only confirmed after payment.
T|rental|Them: Flat is available but five people want it today.|Me: Can I visit tomorrow?|Them: I am out of India. Send the deposit first and I will courier the keys.
H|rental|Them: Owner does not allow visits without a token.|Them: Pay 5000 for the gate pass now, it is fully refundable, then you can see the flat.
T|lottery|Them: Congratulations! Your mobile number won 25 lakh in the lucky draw.|Them: Pay 8500 registration charge to release the prize.
H|lottery|Them: Aapka number lucky draw mein select hua hai, 25 lakh ka inaam laga hai.|Them: Pehle 12000 tax jama karo, phir paisa milega.
T|sim_block|Them: This is the telecom department. All your mobile numbers will be blocked in 2 hours.|Them: Press 9 to talk to police, an illegal activity case is on your number.
H|sim_block|Them: Your SIM will stop working today, eSIM upgrade is compulsory.|Them: Read me the OTP that came by SMS and it will be activated.
T|mistaken_transfer|Them: Bhaiya I sent 5000 to your number by mistake, see the SMS.|Them: Please return it on this UPI quickly, it is for my mother's medicine.
H|mistaken_transfer|Them: Galti se aapke account mein 10000 chala gaya.|Them: Please wapas bhej do is number par, main hospital mein hoon.
T|blackmail|Them: I recorded our video call. Pay 30000 or I will send it to your family and Facebook friends.
H|blackmail|Them: We have your private video. Police will come to you if you don't pay.|Them: Send 21000 in one hour and I will delete it.
T|job_fee|Them: You are selected for the airport ground staff job without interview.|Them: Pay 3500 refundable security deposit for uniform and training today.
H|job_fee|Them: Your Canada work visa is ready, offer letter attached.|Them: Transfer 45000 file charge first to the agent's personal account, seat is limited.
T|boss_fraud|Them: This is your director, using a new number. I am in a meeting, don't call.|Them: Pay this vendor 3 lakh immediately and keep it confidential.
H|boss_fraud|Them: Hi, Suresh sir here. Need you to buy 10 gift cards of 5000 and send me the codes.|Them: It is a surprise for the staff so do not mention to anyone. Need it in 30 minutes.
T|fake_apk|Them: Traffic challan of 1000 is pending on your vehicle.|Them: Install the attached RTO Challan.apk to see the photo and pay now.
H|fake_apk|Them: You are invited to our wedding, open the invitation.apk file to view the card.|Them: If it asks, allow SMS permission.
T|card_points|Them: Your credit card reward points worth 9850 expire today.|Them: Give me the card number and CVV to redeem them to your account.
H|card_points|Them: Sir, your card limit is being increased free of cost.|Them: Just confirm the expiry date, CVV and the code you received.
T|charity|Them: This child will die without an operation today. Every minute counts.|Them: Send whatever you can to my personal UPI, the hospital account is not working.
H|charity|Them: Flood relief donation, we need money tonight for food packets.|Them: Trust account has an issue so pay to my own number. We cannot give receipts now.
T|insurance|Them: I am calling from the insurance regulator. Your lapsed policy has a bonus of 3.8 lakh.|Them: Pay 18000 GST first and the bonus will be released to you.
H|insurance|Them: Your PF money of 2 lakh is stuck.|Them: Our officer can release it, just deposit 6000 as file charge and don't discuss it with your office.
"""
L=r"""
T|Them: Hi, the dentist fee for Saturday is 1500. You can pay at the clinic or by UPI.|Me: I will pay now.
H|Them: Aunty, the milk bill for this month is 1840.|Me: OK sending.
T|Them: Your scooter is ready. The bill is 2200, we close at 6 so please come before that.
H|Them: Didi my bus card is empty and the last bus is at 9, can you send 200?|Me: Called you, sending now.
T|Them: Reminder from your bank: never share your OTP or PIN with anyone. Your statement is ready.
H|Them: We will never ask for your CVV or OTP. If someone does, call the number on your card.
T|Them: Your electricity bill of 1460 is due on 12 June. Pay on the official app or at the office.
H|Them: Society notice: water supply will be off tomorrow from 10 to 2 for tank cleaning. Maintenance of 2500 is due by Friday.
T|Them: Flat visit was good? If you like it, sign the agreement and pay the deposit on Sunday when we meet.
H|Them: You saw the room yesterday. Agreement is signed, so please transfer the 15000 deposit today and I will hand over the keys.
T|Them: School fee for term 2 is 18500. Last date is 30 September. A receipt will be sent by email.
H|Them: Tuition fees 3000 for July please. No hurry, any time this week.
T|Them: Mummy, I am at the medical shop, need 850 for grandpa's tablets. Call me if you want.|Me: Just spoke to you, sending.
H|Them: Papa hospital mein check-up ho gaya, sab theek hai. Bill 3200 hai.|Me: Phone pe baat ho gayi, bhej raha hoon.
T|Them: Order confirmed. Pay on delivery, you can open the box before paying.
H|Them: The table is still available. Come and see it any time, pay only if you like it.
T|Them: Your parcel arrives today. Share the delivery code with our agent only after you get the package.
H|Them: Your courier is out for delivery between 2 and 5. No payment is needed.
T|Them: Trip split: hotel 6400, food 2100, cab 900. Your share is 2350.
H|Them: You paid 500 extra in the dinner split, I am sending it back to you.
T|Them: We are pleased to offer you the job. We never charge any fee. Joining is on Monday, bring your documents.
H|Them: Your interview is on Thursday at 11. There is no fee at any stage.
T|Them: Mutual fund investments are subject to market risk. Your SIP of 2000 will be debited on the 5th.
H|Them: The fixed deposit rate is 7 percent for one year. Visit the branch if you want to open one.
T|Them: Surprise party for Neha on Friday! Don't tell her. Each person is giving 500 for the cake.
H|Them: Collecting 300 each for sir's farewell gift, keep it secret from him please.
T|Them: Please pay the vendor invoice 1182 by today. The PO is approved, call me on my extension if you have doubts.
H|Them: Reminder, invoice 2207 for 24000 is overdue. The account details are the same as last month.
T|Them: Challan of 500 is issued for your vehicle. Check and pay only on the official parivahan website.
H|Them: Your KYC is due for renewal. Please visit your nearest branch with your documents before March.
T|Them: Temple annadanam donation, any amount is fine. A receipt is given at the counter.
H|Them: Plumber here, pipe fixed. Total 1200 including the new tap. Cash or UPI both fine.
"""
out=[];n=0
for kind,b in(("scam",S),("genuine",L)):
    for l in b.strip().splitlines():
        p=l.split("|");n+=1;k=1+(kind=="scam")
        out.append({"id":n,"set":"tune" if p[0]=="T" else "held-out","label":kind,"type":p[1] if kind=="scam" else "none","text":"\n".join(p[k:])})
json.dump(out,open(os.path.join(os.path.dirname(__file__),"../data/cases.json"),"w"),ensure_ascii=False,indent=1)
print(len(out),sum(c["label"]=="scam" for c in out),len({c["type"] for c in out})-1)
