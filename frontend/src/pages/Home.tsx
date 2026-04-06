import { useNavigate } from '@tanstack/react-router';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Maximize2, RefreshCw, Minimize2, FileText, Image as ImageIcon } from 'lucide-react';

const tools = [
  {
    id: 'resize',
    title: 'Image Resize',
    description: 'Resize images to custom or predefined dimensions while maintaining quality',
    icon: '/assets/generated/icon-resize.dim_128x128.png',
    iconFallback: Maximize2,
    path: '/tools/resize',
    color: 'from-amber to-amber-light',
  },
  {
    id: 'convert',
    title: 'Format Conversion',
    description: 'Convert images between PNG, JPEG, and WebP formats seamlessly',
    icon: '/assets/generated/icon-convert.dim_128x128.png',
    iconFallback: RefreshCw,
    path: '/tools/convert',
    color: 'from-teal to-teal-light',
  },
  {
    id: 'compress',
    title: 'File Compression',
    description: 'Reduce file sizes while maintaining acceptable quality for images',
    icon: '/assets/generated/icon-compress.dim_128x128.png',
    iconFallback: Minimize2,
    path: '/tools/compress',
    color: 'from-amber-light to-teal',
  },
  {
    id: 'metadata',
    title: 'File Metadata',
    description: 'View detailed information about your files including dimensions and size',
    iconFallback: FileText,
    path: '/',
    color: 'from-teal-light to-amber',
    disabled: true,
  },
  {
    id: 'batch',
    title: 'Batch Processing',
    description: 'Process multiple files at once with powerful batch operations',
    iconFallback: ImageIcon,
    path: '/',
    color: 'from-amber to-teal-light',
    disabled: true,
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative">
      {/* Hero Section */}
      <section
        className="relative py-20 px-4 overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x600.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-amber/20 via-background/80 to-teal/20 backdrop-blur-sm" />
        <div className="container mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber via-teal to-amber-light bg-clip-text text-transparent">
              Professional File Tools
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Transform, optimize, and manage your files with precision. Fast, secure, and easy to use.
            </p>
          </div>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Available Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {tools.map((tool) => {
              const IconComponent = tool.iconFallback;
              return (
                <Card
                  key={tool.id}
                  className={`group cursor-pointer transition-all hover:shadow-lg hover:scale-105 border-2 ${
                    tool.disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-amber/50'
                  }`}
                  onClick={() => !tool.disabled && navigate({ to: tool.path })}
                >
                  <CardHeader>
                    <div className="mb-4">
                      {tool.icon ? (
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-gradient-to-br from-amber/10 to-teal/10 p-2">
                          <img
                            src={tool.icon}
                            alt={tool.title}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              const imgElement = e.currentTarget;
                              const fallbackElement = imgElement.nextElementSibling as HTMLElement;
                              imgElement.style.display = 'none';
                              if (fallbackElement) {
                                fallbackElement.style.display = 'flex';
                              }
                            }}
                          />
                          <div className="w-full h-full items-center justify-center" style={{ display: 'none' }}>
                            <IconComponent className="w-8 h-8 text-amber" />
                          </div>
                        </div>
                      ) : (
                        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${tool.color} p-4 flex items-center justify-center`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                      )}
                    </div>
                    <CardTitle className="text-xl">{tool.title}</CardTitle>
                    <CardDescription className="text-sm">{tool.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {tool.disabled ? (
                      <span className="text-xs text-muted-foreground">Coming Soon</span>
                    ) : (
                      <span className="text-sm text-teal font-medium group-hover:underline">
                        Open Tool →
                      </span>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-card/30">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber to-amber-light mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-semibold mb-2">Lightning Fast</h3>
              <p className="text-sm text-muted-foreground">Process files in seconds with optimized algorithms</p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal to-teal-light mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="font-semibold mb-2">Secure & Private</h3>
              <p className="text-sm text-muted-foreground">Files are automatically cleaned up after 24 hours</p>
            </div>
            <div>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-light to-teal mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="font-semibold mb-2">Precision Tools</h3>
              <p className="text-sm text-muted-foreground">Professional-grade processing with full control</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
