interface HeaderProps {
    projectsNames: string[];
    projectColors?: string[];
    setProject?: (projectId: number) => void;
}

export function Header({ projectsNames, projectColors, setProject }: HeaderProps) {
    return (
        <div style={{ display: 'flex', gap: '16px', padding: '20px', flexWrap: 'wrap' }}>
            {projectsNames.map((name, index) => (
                <div
                    key={index}
                    onClick={() => setProject?.(index)}
                    style={{
                        padding: '16px 24px',
                        backgroundColor: projectColors?.[index] || '#f0f0f0',
                        borderRadius: '8px',
                        fontSize: '16px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'transform 0.2s, box-shadow 0.2s',
                        color: '#fff',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'translateY(-2px)';
                        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
                    }}
                >
                    {name}
                </div>
            ))}
        </div>
    );
}
