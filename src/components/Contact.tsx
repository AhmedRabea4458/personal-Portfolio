import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Invalid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
});

type FormValues = z.infer<typeof formSchema>;

const contactLinks = [
  {
    href: "mailto:aarr882004@gmail.com",
    icon: Mail,
    label: "Email",
    value: "aarr882004@gmail.com",
  },
  {
    href: "https://github.com/AhmedRabea4458",
    icon: Github,
    label: "GitHub",
    value: "AhmedRabea4458",
  },
  {
    href: "https://www.linkedin.com/in/ahmedrabea886/",
    icon: Linkedin,
    label: "LinkedIn",
    value: "ahmedrabea886",
  },
];

const CONTACT_EMAIL = "aarr882004@gmail.com";

/**
 * Contact transport abstraction.
 * Currently uses a mailto: fallback; swap this body with a fetch() to Formspree
 * or emailjs.send() without changing the form component.
 */
async function submitContactMessage(data: FormValues): Promise<void> {
  const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name}`);
  const body = encodeURIComponent(
    `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
  );
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
}

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = async (data: FormValues) => {
    try {
      await submitContactMessage(data);
      toast({
        title: "Opening your email client",
        description: `Your message is pre-filled for ${CONTACT_EMAIL}.`,
      });
      form.reset();
    } catch {
      toast({
        variant: "destructive",
        title: "Could not open email client",
        description: `Please email me directly at ${CONTACT_EMAIL}.`,
      });
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-transparent to-primary/5 pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display text-white inline-block relative">
            Let's Work Together
            <span className="absolute -bottom-2 left-1/4 w-1/2 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></span>
          </h2>
          <p className="text-muted-foreground mt-6 max-w-xl mx-auto">
            Open to new opportunities, collaborations, and freelance projects. Let's build something great.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-display font-bold text-white mb-6">Get in Touch</h3>
            <p className="text-muted-foreground mb-10 leading-relaxed text-lg">
              I'm currently open to new opportunities. Whether you have a question, a project idea, or just want to say hi — I'll get back to you as soon as possible.
            </p>

            <div className="space-y-5">
              {contactLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : "_blank"}
                  rel="noreferrer"
                  className="flex items-center gap-4 group"
                  data-testid={`link-${link.label.toLowerCase()}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-card border border-white/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                    <link.icon size={20} className="text-muted-foreground group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{link.label}</p>
                    <p className="text-white font-medium">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="glass-card p-8 rounded-3xl border border-white/10">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your name"
                            {...field}
                            className="bg-background/50 border-white/10 focus-visible:ring-primary text-white placeholder:text-muted-foreground/50 h-12"
                            data-testid="input-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="your@email.com"
                            {...field}
                            className="bg-background/50 border-white/10 focus-visible:ring-primary text-white placeholder:text-muted-foreground/50 h-12"
                            data-testid="input-email"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white">Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="What can I help you with?"
                            className="bg-background/50 border-white/10 focus-visible:ring-primary text-white placeholder:text-muted-foreground/50 resize-none h-32"
                            {...field}
                            data-testid="input-message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full h-12 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white border-0 font-medium text-lg"
                    disabled={form.formState.isSubmitting}
                    data-testid="button-submit"
                  >
                    {form.formState.isSubmitting ? "Sending..." : <><Send className="mr-2 w-5 h-5" /> Send Message</>}
                  </Button>
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
