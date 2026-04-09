import { 
  Shield, Info, Briefcase, GraduationCap, Image, Mail, Bot, AlertTriangle, 
  Users, Target, Activity, FileText, Lock, Scale, History, Cpu, Globe, 
  HeartHandshake, Search, BookOpen, Award, UserCheck, MessageSquare, 
  MapPin, UserPlus, FileCheck, Megaphone, CheckCircle, Upload, HelpCircle,
  Share2, UserCircle, Landmark, Star, MessageCircle, AlertOctagon, 
  Heart, LifeBuoy, Book, Gavel, Lightbulb, CheckSquare, Zap, ShieldAlert,
  ShieldCheck, ShieldPlus, ShieldQuestion
} from 'lucide-react';

export const menuData = [
  {
    title: "About Us",
    icon: Info,
    items: [
      { name: "Your Identity", icon: UserCircle },
      { name: "Our Introduction", icon: Info },
      { name: "What We Do", icon: Activity },
      { name: "Mission & Vision", icon: Target },
      { name: "Our Activity", icon: Zap },
      { name: "Purpose", icon: Shield },
      { name: "Objective", icon: CheckSquare },
      { name: "Achievement", icon: Award },
      { name: "Legal & Compliance", icon: Landmark },
      { name: "Privacy Policy", icon: Lock },
      { name: "Data Protection Policy", icon: ShieldCheck },
      { name: "Terms & Condition", icon: FileText },
      { name: "Rules & Regulation", icon: Scale },
      { name: "Our Instruction", icon: BookOpen },
      { name: "Legal Disclaimer", icon: AlertOctagon },
      { name: "Copyright Registration", icon: FileCheck },
      { name: "Partnership & Collaboration", icon: HeartHandshake },
      { name: "History", icon: History }
    ]
  },
  {
    title: "Our Services",
    icon: Cpu,
    items: [
      { name: "Software & IT Services", icon: Cpu },
      { name: "Digital Marketing", icon: Globe },
      { name: "Victim Support", icon: LifeBuoy },
      { name: "Legal Documentation", icon: FileText },
      { name: "Cyber Security", icon: ShieldAlert },
      { name: "Cyber Investigation", icon: Search },
      { name: "Legal Services", icon: Gavel },
      { name: "Education Services", icon: Book },
      { name: "Training & Internship", icon: GraduationCap },
      { name: "Placement Services", icon: Briefcase }
    ]
  },
  {
    title: "Programs",
    icon: GraduationCap,
    items: [
      { name: "Training", icon: Zap },
      { name: "Internship", icon: Briefcase },
      { name: "Awareness Programs", icon: Megaphone },
      { name: "Certification Course", icon: Award }
    ]
  },
  {
    title: "Resources",
    icon: FileText,
    items: [
      { name: "Job Vacancy", icon: UserPlus, badge: true },
      { name: "Recruitment Rules", icon: Scale },
      { name: "Post Vacancy", icon: Megaphone, badge: true, memberOnly: true },
      { name: "Online Application", icon: FileCheck, badge: true },
      { name: "Recruitment Advertisement", icon: Megaphone, badge: true },
      { name: "Application Status", icon: CheckCircle, badge: true },
      { name: "Submit Resume", icon: Upload }
    ]
  },
  {
    title: "Gallery",
    icon: Image,
    items: [
      { name: "Our Student", icon: Users },
      { name: "Media & Press", icon: Megaphone }
    ]
  },
  {
    title: "Contact",
    icon: Mail,
    items: [
      { name: "Help Desk", icon: HelpCircle },
      { name: "Follow Apps", icon: Share2 },
      { name: "Branch Details", icon: MapPin },
      { name: "Our Officer", icon: UserCheck },
      { name: "Our Employee", icon: Users },
      { name: "Our Teacher", icon: GraduationCap },
      { name: "Reporter", icon: Megaphone },
      { name: "Advocate", icon: Scale },
      { name: "Legal Advisor", icon: Landmark },
      { name: "Board of Director", icon: Users },
      { name: "Board Member", icon: UserCircle },
      { name: "Review", icon: Star },
      { name: "Feedback", icon: MessageSquare }
    ]
  }
];

export const reportMenu = {
  title: "Report Cyber Crime",
  icon: AlertTriangle,
  items: [
    { name: "Cyber Report", icon: AlertTriangle },
    { name: "Check Complain Status", icon: CheckCircle },
    { name: "Cyber Security Tips", icon: Lightbulb },
    { name: "Safety for Women", icon: Heart },
    { name: "Victim Rights", icon: ShieldCheck },
    { name: "Introduction", icon: Info },
    { name: "Instruction", icon: BookOpen },
    { name: "Guidelines", icon: HelpCircle },
    { name: "Rules & Regulation", icon: Scale },
    { name: "Legal Guidance", icon: Scale },
    { name: "Declarations", icon: FileCheck },
    { name: "How to Report", icon: Search },
    { name: "Case Reporting", icon: FileText },
    { name: "Awareness Tips", icon: Megaphone },
    { name: "Types of Crimes", icon: ShieldAlert },
    { name: "Cyber Laws", icon: Gavel },
    { name: "Success Stories", icon: Award }
  ]
};
