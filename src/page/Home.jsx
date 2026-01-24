import React, { useMemo, useState } from "react";
import {
  Button,
  Card,
  Form,
  Input,
  Drawer,
  Modal,
  message as antdMessage,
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
      "A full-stack community platform featuring authentication, role-based admin access, post management, and scalable REST APIs. Designed for performance and maintainability.",
    stacks: {
      frontend: ["React.js", "AntD", "Tailwind"],
      backend: ["Node.js", "Express", "MongoDB"],
    },
    image: cutlist,
    live: "https://cutlist.vercel.app/admin-login",
    repo: "https://github.com/emmasam1/cutlist.git",
  },
  {
    title: "Withread",
    description:
      "A modern social media application with animated UI, dashboards, and secure backend APIs. Built for scalability and smooth user experience.",
    stacks: {
      frontend: ["Next.js", "AntD", "Tailwind", "Framer Motion"],
      backend: ["Node.js", "Express", "MongoDB"],
    },
    image: withread,
    live: "https://withread.vercel.app/dashboard",
    repo: "https://github.com/emmasam1/withread.git",
  },
  {
    title: "Point of Sale System",
    description:
      "An enterprise-grade POS system with inventory management, sales tracking, analytics, and role-based access for admins and cashiers.",
    stacks: {
      frontend: ["React.js", "AntD", "Tailwind"],
      backend: ["Node.js", "Express", "MongoDB"],
    },
    image: pos,
    live: "https://point-of-sales-liart.vercel.app/",
  },
  {
    title: "Smart Schola (ERP)",
    description:
      "A comprehensive school ERP platform covering academics, finance, staff management, and reporting. Used by real institutions in production.",
    stacks: {
      frontend: ["React.js", "AntD", "Tailwind"],
      backend: ["Node.js", "Express", "MongoDB"],
    },
    image: smartSchola,
    live: "https://paris-sms.vercel.app/",
  },
  {
    title: "Ilefund (PropTech / FinTech)",
    description:
      "A real estate investment platform enabling users to save, invest, and purchase properties through automated financial workflows and secure APIs.",
    stacks: {
      frontend: ["React.js", "Tailwind"],
      backend: ["Node.js", "Express", "MongoDB"],
      other: ["FinTech", "Payments"],
    },
    image: ilefund,
    live: "https://ilefund.com/",
  },
];

export default function Home() {
  /* ===================== PERSONAL ===================== */
  const yourName = "Braimah Halima Ahmed";
  const yourRole = "Full-Stack Software Engineer";
  const yourEmail = "halima.braimah@gmail.com";
  const yourPhone = "+44 7393 121148";

  const whatsappNumberOnly = useMemo(
    () => yourPhone.replace(/\D/g, ""),
    [yourPhone]
  );

  const whatsappHref = useMemo(() => {
    const text = encodeURIComponent(
      "Hello Halima, I came across your portfolio and would like to connect."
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
          "EsTzN-dWRv49434Ne"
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
          }
        );
    });
  };

  return (
    <div className="bg-slate-950 text-slate-100">
      {/* ===================== NAV ===================== */}
      <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between">
          <span className="font-semibold text-violet-400">{yourName}</span>
          <div className="flex gap-6 text-sm">
            <a href="#about" className="hover:text-violet-400">About</a>
            <a href="#projects" className="hover:text-violet-400">Projects</a>
            <a href="#contact" className="hover:text-violet-400">Contact</a>
          </div>
        </div>
      </nav>

      {/* ===================== HERO ===================== */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <motion.img
          src={photo}
          className="w-56 h-56 rounded-full border-4 border-violet-500 object-cover"
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 6, repeat: Infinity }}
        />

        <h1 className="mt-6 text-4xl md:text-6xl font-semibold">
          Hi, I’m <span className="text-violet-400">{yourName}</span>
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-slate-400">
          Full-Stack Engineer building reliable, scalable, and production-ready
          web applications.
        </p>

        <div className="mt-6 flex gap-4">
          <SocialBtn href={`mailto:${yourEmail}`} icon={<MdOutlineMail />} />
          <SocialBtn href="www.linkedin.com/in/halima-braimah-ahmed-88b993172" icon={<FaLinkedinIn />} />
          <SocialBtn href={whatsappHref} icon={<FaWhatsapp />} />
        </div>
      </section>

      {/* ===================== ABOUT ===================== */}
      <section id="about" className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-semibold mb-6">About Me</h2>
        <p className="text-slate-400 text-lg leading-relaxed">
          I’m a results-driven Full-Stack Software Engineer with hands-on
          experience building real-world products used by businesses and end
          users. I specialize in React, Next.js, Node.js, and MongoDB, delivering
          clean, maintainable code and scalable architectures.
          <br />
          I thrive in fast-paced teams, communicate clearly with stakeholders,
          and take ownership from idea to deployment. If you’re looking for a
          developer who can ship features, solve problems, and add value from
          day one — I’m ready.
        </p>
      </section>

      {/* ===================== PROJECTS ===================== */}
      <section id="projects" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-semibold mb-12 text-center">
          Selected Projects
        </h2>

        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {projects.map((p) => (
            <motion.div
              key={p.title}
              variants={{
                hidden: { opacity: 0, y: 40 },
                show: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -8 }}
            >
              <Card
                onClick={() => showProject(p)}
                className="bg-slate-900 border-slate-800 rounded-2xl cursor-pointer"
                cover={
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-48 w-full object-cover"
                  />
                }
              >
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-slate-400 text-sm mt-2">
                  Click to view details
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ===================== PROJECT MODAL ===================== */}
      <Modal
        open={projectOpen}
        onCancel={() => setProjectOpen(false)}
        footer={null}
        centered
        title={selectedProject?.title}
      >
        {selectedProject && (
          <>
            <p className="mb-4">{selectedProject.description}</p>

            {Object.entries(selectedProject.stacks).map(([key, items]) => (
              <div key={key} className="mb-3">
                <strong className="capitalize">{key}:</strong>
                <div className="flex flex-wrap gap-2 mt-1">
                  {items.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded-full bg-slate-200 text-slate-900"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex gap-3 mt-6">
              <Button type="primary" href={selectedProject.live} target="_blank">
                View Live Demo
              </Button>
              {selectedProject.repo && (
                <Button
                  icon={<FaGithub />}
                  href={selectedProject.repo}
                  target="_blank"
                >
                  GitHub
                </Button>
              )}
            </div>
          </>
        )}
      </Modal>

      {/* ===================== CONTACT ===================== */}
      <section id="contact" className="bg-slate-900 py-20 text-center">
        <h2 className="text-3xl font-semibold mb-4">Get in Touch</h2>
        <p className="text-slate-400 mb-6">
          Available for UK roles, remote opportunities, and contract work.
        </p>

        <div className="flex justify-center gap-4">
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
        © {new Date().getFullYear()} {yourName}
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
