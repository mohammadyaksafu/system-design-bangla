# System Design গল্পে গল্পে 🇧🇩

বাংলায় গল্পের মাধ্যমে **case-based System Design** শেখার একটা ফ্রি রিসোর্স।

একটা ছোট মুদি দোকান "হাটবাজার" কীভাবে দেশের বড় অনলাইন বাজার হয়ে ওঠে, সেই গল্পের সাথে সাথে শিখুন। প্রতিটা টুলের জন্য চারটা প্রশ্ন: **সমস্যা কী? কীভাবে সমাধান? কখন ব্যবহার? কখন নয়?**

👉 **পড়ুন:** https://mohammadyaksafu.github.io/system-design-bangla/

## সূচিপত্র (৩০টা অধ্যায়, ৫টা পর্ব)

**পর্ব ১: ভিত্তি**
০. কেন Case-based চিন্তা · ১. Monolith · ২. **Docker** · ৩. **Worker / Queue** · ৪. **Microservice** · ৫. **Multiple Database** · ৬. **Kafka** · ৭. **Redis** · ৮. **RabbitMQ**

**পর্ব ২: Operating System — ভেতরের কলকব্জা**
৯. Process, Thread ও Event Loop · ১০. Race Condition, Lock ও Deadlock · ১১. Memory, Leak ও OOM Killer · ১২. CPU Scheduling, I/O ও Container-এর ভেতরের Linux

**পর্ব ৩: স্কেল ও টিকে থাকা**
১৩. Load Balancer · ১৪. Caching ও CDN · ১৫. Replication ও Sharding · ১৬. Rate Limit ও Circuit Breaker · ১৭. Kubernetes · ১৮. Observability · ১৯. CAP Theorem

**পর্ব ৪: Machine Learning System Design**
২০. ML System কেন আলাদা · ২১. Recommendation সিস্টেম ডিজাইন · ২২. রিয়েল-টাইম Fraud Detection · ২৩. MLOps: Drift ও A/B Test · ২৪. বাংলা সাপোর্ট চ্যাটবট (LLM + RAG)

**পর্ব ৫: অনুশীলন**
২৫. সব মিলিয়ে একটা অর্ডারের যাত্রা · ২৬. Decision Guide · ২৭. ১৩টা Case Study · ২৮. সাধারণ ভুল · ২৯. শব্দকোষ

## ফিচার

- সম্পূর্ণ বাংলায়, গল্প ও দেশি উপমা দিয়ে (টিফিন ক্যারিয়ার, জিপিও-র বাছাই ঘর, গুলিস্তানের জ্যাম, খোলা বই পরীক্ষা...)
- প্রতিটা অধ্যায় আলাদা পেজ, মোবাইলে পড়ার জন্য বানানো: নিচে আগের/পরের বার, লেখার আকার বদলানো, রাতের থিম, টেবিল মোবাইলে কার্ড হয়ে যায়, ডায়াগ্রাম আঙুলে সরানো যায়
- কোথায় পড়া থামিয়েছেন আর কোন অধ্যায় পড়া হয়েছে, সাইট মনে রাখে
- SVG আর্কিটেকচার ডায়াগ্রাম আর কোড উদাহরণ: Dockerfile, BullMQ, KafkaJS, Redis, RabbitMQ, SQL lock, Kubernetes YAML, Python A/B test
- শুধু HTML + CSS + সামান্য JS, কোনো build লাগে না

## নতুন অধ্যায় যোগ করবেন যেভাবে

1. যেকোনো অধ্যায়ের HTML ফাইল কপি করে নতুন নাম দিন, `<section>`-এর ভেতরের লেখা বদলান।
2. `script.js`-এর শুরুর `CHAPTERS` তালিকায় একটা লাইন যোগ করুন। সূচিপত্র, হোম পেজের কার্ড আর আগের/পরের বোতাম নিজে থেকেই আপডেট হবে।

## অবদান রাখুন

ভুল পেলে, নতুন কেস স্টাডি বা অধ্যায় যোগ করতে চাইলে Issue বা Pull Request দিন। স্বাগতম!

> "সমস্যা আগে, টুল পরে।"
