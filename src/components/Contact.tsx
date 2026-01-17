import { useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      className="relative w-full py-24 px-8"
      style={{
        background: 'radial-gradient(ellipse 96px 5890px at 50% 50%, rgba(0,0,0,0.16), rgba(26,21,21,0))',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex justify-center mb-16">
          <div className="relative">
            <div className="border-8 border-black w-[367px] h-[107px] flex items-center justify-center">
              <h2 className="text-[30px] font-bold font-['Montserrat'] text-black text-center tracking-[10.6614px]">
                CONTACT
              </h2>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="text-center mb-16">
          <p className="text-[15px] font-['Open_Sans'] text-black">
            For further information, kindly contact me at Email
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-12">
          <div className="relative">
            <div className="w-full h-[1px] bg-black mb-2" />
            <div className="flex items-start">
              <div className="w-[5px] h-[48px] bg-black flex-shrink-0" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="flex-1 bg-transparent border-none outline-none text-[14px] font-bold font-['Montserrat'] text-black tracking-[0.56px] placeholder:text-[#8b8b8b] pl-3"
                placeholder="ENTER YOUR NAME*"
              />
            </div>
          </div>

          <div className="relative">
            <div className="w-full h-[1px] bg-black mb-2" />
            <div className="flex items-start">
              <div className="w-[5px] h-[48px] bg-black flex-shrink-0" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="flex-1 bg-transparent border-none outline-none text-[14px] font-bold font-['Montserrat'] text-black tracking-[0.56px] placeholder:text-[#8b8b8b] pl-3"
                placeholder="ENTER YOUR EMAIL*"
              />
            </div>
          </div>

          <div className="relative">
            <div className="w-full h-[1px] bg-black mb-2" />
            <div className="flex items-start">
              <div className="w-[5px] h-[48px] bg-black flex-shrink-0" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="flex-1 bg-transparent border-none outline-none text-[14px] font-bold font-['Montserrat'] text-black tracking-[0.56px] placeholder:text-[#8b8b8b] pl-3"
                placeholder="PHONE NUMBER"
              />
            </div>
          </div>

          <div className="relative">
            <div className="w-full h-[1px] bg-black mb-2" />
            <div className="flex items-start">
              <div className="w-[5px] min-h-[120px] bg-black flex-shrink-0" />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                className="flex-1 bg-transparent border-none outline-none text-[14px] font-bold font-['Montserrat'] text-black tracking-[0.56px] placeholder:text-[#8b8b8b] resize-none pl-3"
                placeholder="YOUR MESSAGE*"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="flex items-center gap-4 group hover:opacity-80 transition-opacity"
            >
              <div className="w-[45px] h-[3px] bg-black" />
              <span className="text-[16px] font-bold font-['Montserrat'] text-black tracking-[1.6px]">
                SUBMIT
              </span>
              <div className="w-[45px] h-[3px] bg-black" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}