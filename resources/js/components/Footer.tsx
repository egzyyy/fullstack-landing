const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 text-center mt-auto">
      <div className="max-w-7xl mx-auto px-6">
        <p className="mb-2">&copy; {new Date().getFullYear()} MultiSystem Hub. All rights reserved.</p>
        <p className="text-sm">Built with Laravel & React</p>
      </div>
    </footer>
  );
};

export default Footer;
