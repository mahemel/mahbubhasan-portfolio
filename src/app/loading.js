const Loading = () => {
    return (
        <div className="fixed inset-0 z-100 flex items-center justify-center bg-black">
            <div className="relative flex flex-col items-center gap-4">
                <div className="w-10 h-10 rounded-full border-4 border-gold border-t-gold/50 animate-spin"></div>

                <h2 className="text-base font-firaSans font-medium text-gold tracking-wide">
                    Loading...
                </h2>
            </div>
        </div>
    );
};

export default Loading;
