import React, { useMemo, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  Drawer,
  message as antdMessage,
  Modal,
} from "antd";
import { FaLinkedinIn, FaWhatsapp, FaGithub, FaPhone } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

import photo from "../assets/photo.jpg";
import cutlist from "../assets/cutlist.png";
import withread from "../assets/withread.jpeg";
import pos from "../assets/pos.png";
import smartSchola from "../assets/smartSchola.png";
import ilefund from "../assets/ilefund.png";

/* ===================== PROJECTS ===================== */
const projects = [
  {
    title: "Cutlist",
    description:
      "React + AntD community platform with posts, Tailwind for frontend and Node.js backend. Currently in testing phase.",
    tags: ["React.js", "AntD", "Tailwind", "Node.js", "Express", "MongoDB"],
    image: cutlist,
    link: "https://cutlist.vercel.app/admin-login",
    repo: "https://github.com/emmasam1/cutlist.git",
    login: { user: "8055120900", password: "1234" },
  },
  {
    title: "Withread",
    description:
      "Next.js + AntD platform with posts, Tailwind for frontend and Node.js backend. A social media app",
    tags: [
      "Next.js",
      "AntD",
      "Tailwind",
      "Framer Motion",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    image: withread,
    link: "https://withread.vercel.app/dashboard",
    repo: "https://github.com/emmasam1/withread.git",
  },
  {
    title: "Point of Sale",
    description:
      "React, Tailwind, AntD frontend and Node.js backend POS system with product management, sales tracking, and analytics.",
    tags: ["React", "Tailwind", "AntD", "Node.js", "Express", "MongoDB"],
    image: pos,
    link: "https://example.com/portfolio",
    repo: "https://github.com/you/portfolio",
    login: {
      user: "finderic84@gmail.com (cashier) and oyivosam12@gmail.com (admin)",
      password: "123456@",
    },
  },
  {
    title: "Smart Schola",
    description:
      "A comprehensive Enterprise Resource Planning (ERP) solution for educational institutions. This full-stack platform streamlines administrative workflows, featuring role-based access control for admins and staff, automated financial tracking, and real-time student data management.",
    tags: ["React", "Tailwind", "AntD", "Node.js", "Express", "MongoDB"],
    image: smartSchola,
    link: "https://paris-sms.vercel.app/",
    // repo: "https://github.com/you/portfolio",
    note: "Full live demo available upon request.",
    // login: {
    //   user: "Full live demo available upon request.",
    //   password: "123456@",
    // },
  },
  {
    title: "Ilefund",
    description:
      "A sophisticated PropTech and FinTech platform designed to democratize real estate investment. The application enables users to save towards property ownership, purchase land or houses, and invest in high-growth real estate portfolios through fractionalized assets and automated savings plans.",
    tags: ["React", "Tailwind", "Node.js", "Express", "MongoDB", "FinTech"],
    image: ilefund, // Replace with your image variable
    link: "https://ilefund.com/",
    // repo: "https://github.com/you/ilefund-repo", // Link to your repo if public
    note: "Production-ready application. A private staging demo with test credentials can be provided upon request for technical evaluation.",
  },
];

export default function Home() {
  /* ===================== PERSONAL DETAILS ===================== */
  const yourName = "Braimah Halima Ahmed";
  const yourRole = "Full-Stack Software Engineer";
  const yourEmail = "halima.braimah@gmail.com";
  const yourPhone = "+44 7393 121148";

  /* ===================== WHATSAPP ===================== */
  const whatsappNumberOnly = useMemo(
    () => yourPhone.replace(/\D/g, ""),
    [yourPhone],
  );

  const whatsappHref = useMemo(() => {
    const text = encodeURIComponent(
      "Hello Halima, I came across your portfolio and would like to connect.",
    );
    return `https://wa.me/${whatsappNumberOnly}?text=${text}`;
  }, [whatsappNumberOnly]);

  /* ===================== STATE ===================== */
  const [open, setOpen] = useState(false);
  const [projectOpen, setProjectOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();

  const showProject = (project) => {
    setSelectedProject(project);
    setProjectOpen(true);
  };

  /* ===================== EMAIL ===================== */
  const onContactSubmit = () => {
    setLoading(true);
    form.validateFields().then((values) => {
      emailjs
        .send(
          "service_gozwykh",
          "template_g69q20z",
          {
            from_name: values.name,
            reply_to: values.email,
            message: values.message,
            to_email: yourEmail,
          },
          "EsTzN-dWRv49434Ne",
        )
        .then(
          () => {
            antdMessage.success("Message sent successfully");
            setLoading(false);
            setOpen(false);
            form.resetFields();
          },
          () => {
            setLoading(false);
            antdMessage.error("Failed to send message");
          },
        );
    });
  };

  return (
    <div className="bg-slate-950 text-slate-100 font-sans">
      {/* ===================== NAV ===================== */}
      <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <span className="font-semibold text-violet-400">{yourName}</span>
          <div className="flex gap-6 text-sm">
            <a href="#about" className="hover:text-violet-400">
              About
            </a>
            <a href="#projects" className="hover:text-violet-400">
              Projects
            </a>
            <a href="#contact" className="hover:text-violet-400">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* ===================== HERO ===================== */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <motion.img
          src={photo}
          alt="Braimah Halima Ahmed"
          className="w-40 h-40 rounded-full border-4 border-violet-500 object-cover shadow-lg"
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <h1 className="mt-6 text-4xl md:text-6xl font-semibold">
          Hello, I’m <span className="text-violet-400">{yourName}</span>
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-slate-400">
          {yourRole} • I build modern apps with React, Next.js, Node.js, and
          scalable APIs.
        </p>

        <div className="mt-6 flex gap-4">
          <SocialBtn href={`mailto:${yourEmail}`} icon={<MdOutlineMail />} />
          <SocialBtn href="https://github.com/" icon={<FaGithub />} />
          <SocialBtn href="https://linkedin.com/" icon={<FaLinkedinIn />} />
          <SocialBtn href={whatsappHref} icon={<FaWhatsapp />} />
        </div>
      </section>

      {/* ===================== ABOUT ===================== */}
      <section id="about" className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-semibold mb-6">About Me</h2>
        <p className="text-slate-400 leading-relaxed text-lg">
          I’m a passionate engineer who loves turning complex problems into
          elegant solutions. With a focus on modern JavaScript frameworks and
          backend scalability, I bring full-stack experience from idea to
          deployment.
        </p>
      </section>

      {/* ===================== PROJECTS ===================== */}
      <section id="projects" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-semibold mb-10 text-center">
          Selected Projects
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <Card
              key={p.title}
              className="bg-slate-900 border-slate-800 rounded-xl cursor-pointer"
              cover={
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-48 w-full object-cover"
                />
              }
              onClick={() => showProject(p)}
            >
              <h3 className="text-lg font-medium">{p.title}</h3>
              <p className="text-gray-400">
                {p.description?.length > 150
                  ? `${p.description.slice(0, 150)}...`
                  : p.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* ===================== PROJECT MODAL ===================== */}
      <Modal
        open={projectOpen}
        title={selectedProject?.title}
        onCancel={() => setProjectOpen(false)}
        footer={null}
        centered
      >
        {selectedProject && (
          <>
            <p>{selectedProject.description}</p>
            <ul className="list-disc ml-5 mt-4">
              {selectedProject.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </>
        )}
      </Modal>

      {/* ===================== CONTACT ===================== */}
      <section id="contact" className="bg-slate-900 py-20 text-center">
        <h2 className="text-3xl font-semibold mb-4">Get in Touch</h2>
        <p className="text-slate-400 mb-6">
          Open to UK-based roles, remote opportunities, and freelance work.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <Button type="primary" onClick={() => setOpen(true)}>
            Send a Message
          </Button>
          <Button href={whatsappHref} target="_blank">
            WhatsApp
          </Button>
          <Button href={`tel:${yourPhone}`} icon={<FaPhone />}>
            Call
          </Button>
        </div>
      </section>

      <footer className="py-6 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} {yourName}. UK-based Full-Stack Engineer.
      </footer>

      {/* ===================== CONTACT DRAWER ===================== */}
      <Drawer title="Contact" open={open} onClose={() => setOpen(false)}>
        <Form layout="vertical" form={form}>
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="email"
            label="Email"
            rules={[{ required: true, type: "email" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            name="message"
            label="Message"
            rules={[{ required: true }]}
          >
            <Input.TextArea rows={4} />
          </Form.Item>
          <Button type="primary" loading={loading} onClick={onContactSubmit}>
            Send
          </Button>
        </Form>
      </Drawer>
    </div>
  );
}

/* ===================== SOCIAL BUTTON ===================== */
function SocialBtn({ href, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="bg-slate-800 hover:bg-violet-500 transition p-3 rounded-full"
    >
      {icon}
    </a>
  );
}
