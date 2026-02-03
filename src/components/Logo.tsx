
interface LogoProps {
    variant?: 'light' | 'dark';
    showMark?: boolean;
    size?: 'sm' | 'md' | 'lg';
}

export function Logo({ variant = 'dark', showMark = true, size = 'md' }: LogoProps) {
    const colorClass = variant === 'light' ? 'text-[#F6E9C7]' : 'text-black';
    const fillColor = variant === 'light' ? '#F6E9C7' : '#000000';

    const sizeConfig = {
        sm: { height: 28, fontSize: '28px', gap: 'gap-3' },
        md: { height: 42, fontSize: '42px', gap: 'gap-4' },
        lg: { height: 56, fontSize: '56px', gap: 'gap-6' },
    };

    const { height, fontSize, gap } = sizeConfig[size];

    return (
        <div className={`flex items-center ${gap}`}>
            {/* Geometric S mark */}
            {showMark && (
                <svg width={height} height={height} viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Top bar */}
                    <rect x="0" y="0" width="56" height="16" fill={fillColor} />
                    {/* Middle bar - right aligned */}
                    <rect x="24" y="20" width="32" height="16" fill={fillColor} />
                    {/* Bottom bar */}
                    <rect x="0" y="40" width="56" height="16" fill={fillColor} />
                </svg>
            )}

            {/* SLEXIUM wordmark */}
            <div className={`${colorClass} select-none`}
                style={{
                    fontFamily: '"Inter", "SF Pro Display", -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif',
                    fontSize: fontSize,
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    lineHeight: 1
                }}>
                SLEXIUM
            </div>
        </div>
    );
}
