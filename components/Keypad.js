// Keypad component with full keyboard layout
function Keypad() {
  try {
    return (
      <div className="mx-1 h-full [transform:translateZ(0)] rounded-md bg-[#050505] p-1" data-name="keypad" data-file="components/Keypad.js">
        {/* First Row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <KBtn className="w-10 items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">
            esc
          </KBtn>
          <KBtn>
            <IconBrightnessDown className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F1</span>
          </KBtn>
          <KBtn>
            <IconBrightnessUp className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F2</span>
          </KBtn>
          <KBtn>
            <IconTable className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F3</span>
          </KBtn>
          <KBtn>
            <IconSearch className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F4</span>
          </KBtn>
          <KBtn>
            <IconMicrophone className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F5</span>
          </KBtn>
          <KBtn>
            <IconMoon className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F6</span>
          </KBtn>
          <KBtn>
            <IconPlayerTrackPrev className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F7</span>
          </KBtn>
          <KBtn>
            <IconPlayerSkipForward className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F8</span>
          </KBtn>
          <KBtn>
            <IconPlayerTrackNext className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F9</span>
          </KBtn>
          <KBtn>
            <IconVolume3 className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F10</span>
          </KBtn>
          <KBtn>
            <IconVolume2 className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F11</span>
          </KBtn>
          <KBtn>
            <IconVolume className="h-[6px] w-[6px]" />
            <span className="mt-1 inline-block">F12</span>
          </KBtn>
        </div>

        {/* Second row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <KBtn>
            <span className="block">~</span>
            <span className="mt-1 block">`</span>
          </KBtn>
          <KBtn>
            <span className="block">!</span>
            <span className="block">1</span>
          </KBtn>
          <KBtn>
            <span className="block">@</span>
            <span className="block">2</span>
          </KBtn>
          <KBtn>
            <span className="block">#</span>
            <span className="block">3</span>
          </KBtn>
          <KBtn>
            <span className="block">$</span>
            <span className="block">4</span>
          </KBtn>
          <KBtn>
            <span className="block">%</span>
            <span className="block">5</span>
          </KBtn>
          <KBtn>
            <span className="block">^</span>
            <span className="block">6</span>
          </KBtn>
          <KBtn>
            <span className="block">&</span>
            <span className="block">7</span>
          </KBtn>
          <KBtn>
            <span className="block">*</span>
            <span className="block">8</span>
          </KBtn>
          <KBtn>
            <span className="block">(</span>
            <span className="block">9</span>
          </KBtn>
          <KBtn>
            <span className="block">)</span>
            <span className="block">0</span>
          </KBtn>
          <KBtn>
            <span className="block">_</span>
            <span className="block">-</span>
          </KBtn>
          <KBtn>
            <span className="block">+</span>
            <span className="block">=</span>
          </KBtn>
          <KBtn className="w-10 items-end justify-end pr-[4px] pb-[2px]" childrenClassName="items-end">
            delete
          </KBtn>
        </div>

        {/* Third row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <KBtn className="w-10 items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">
            tab
          </KBtn>
          <KBtn><span className="block">Q</span></KBtn>
          <KBtn><span className="block">W</span></KBtn>
          <KBtn><span className="block">E</span></KBtn>
          <KBtn><span className="block">R</span></KBtn>
          <KBtn><span className="block">T</span></KBtn>
          <KBtn><span className="block">Y</span></KBtn>
          <KBtn><span className="block">U</span></KBtn>
          <KBtn><span className="block">I</span></KBtn>
          <KBtn><span className="block">O</span></KBtn>
          <KBtn><span className="block">P</span></KBtn>
          <KBtn>
            <span className="block">[</span>
          </KBtn>
          <KBtn>
            <span className="block">]</span>
          </KBtn>
          <KBtn>
            <span className="block">\</span>
          </KBtn>
        </div>

        {/* Fourth Row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <KBtn className="w-[2.8rem] items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">
            caps
          </KBtn>
          <KBtn><span className="block">A</span></KBtn>
          <KBtn><span className="block">S</span></KBtn>
          <KBtn><span className="block">D</span></KBtn>
          <KBtn><span className="block">F</span></KBtn>
          <KBtn><span className="block">G</span></KBtn>
          <KBtn><span className="block">H</span></KBtn>
          <KBtn><span className="block">J</span></KBtn>
          <KBtn><span className="block">K</span></KBtn>
          <KBtn><span className="block">L</span></KBtn>
          <KBtn><span className="block">;</span></KBtn>
          <KBtn><span className="block">'</span></KBtn>
          <KBtn className="w-[2.85rem] items-end justify-end pr-[4px] pb-[2px]" childrenClassName="items-end">
            return
          </KBtn>
        </div>

        {/* Fifth Row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <KBtn className="w-[3.65rem] items-end justify-start pb-[2px] pl-[4px]" childrenClassName="items-start">
            shift
          </KBtn>
          <KBtn><span className="block">Z</span></KBtn>
          <KBtn><span className="block">X</span></KBtn>
          <KBtn><span className="block">C</span></KBtn>
          <KBtn><span className="block">V</span></KBtn>
          <KBtn><span className="block">B</span></KBtn>
          <KBtn><span className="block">N</span></KBtn>
          <KBtn><span className="block">M</span></KBtn>
          <KBtn><span className="block">,</span></KBtn>
          <KBtn><span className="block">.</span></KBtn>
          <KBtn><span className="block">/</span></KBtn>
          <KBtn className="w-[3.65rem] items-end justify-end pr-[4px] pb-[2px]" childrenClassName="items-end">
            shift
          </KBtn>
        </div>

        {/* Sixth Row */}
        <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
          <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
            <span className="block text-[4px]">fn</span>
          </KBtn>
          <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
            <span className="block text-[4px]">ctrl</span>
          </KBtn>
          <KBtn className="" childrenClassName="h-full justify-between py-[4px]">
            <span className="block text-[4px]">opt</span>
          </KBtn>
          <KBtn className="w-8" childrenClassName="h-full justify-between py-[4px]">
            <IconCommand className="h-[6px] w-[6px]" />
          </KBtn>
          <KBtn className="w-[8.2rem]"></KBtn>
          <KBtn className="w-8" childrenClassName="h-full justify-between py-[4px]">
            <IconCommand className="h-[6px] w-[6px]" />
          </KBtn>
          <div className="mt-[2px] flex h-6 w-[4.9rem] flex-col items-center justify-end rounded-[4px] p-[0.5px]">
            <KBtn className="h-3 w-6">
              <IconCaretUpFilled className="h-[6px] w-[6px]" />
            </KBtn>
            <div className="flex">
              <KBtn className="h-3 w-6">
                <IconCaretLeftFilled className="h-[6px] w-[6px]" />
              </KBtn>
              <KBtn className="h-3 w-6">
                <IconCaretDownFilled className="h-[6px] w-[6px]" />
              </KBtn>
              <KBtn className="h-3 w-6">
                <IconCaretRightFilled className="h-[6px] w-[6px]" />
              </KBtn>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Keypad component error:', error);
    return null;
  }
}

// Key button component
function KBtn({ className, children, childrenClassName, backlit = true }) {
  try {
    return (
      <div
        className={cn(
          "[transform:translateZ(0)] rounded-[4px] p-[0.5px]",
          backlit && "bg-white/[0.2] shadow-xl shadow-white",
        )}
      >
        <div
          className={cn(
            "flex h-6 w-6 items-center justify-center rounded-[3.5px] bg-[#0A090D]",
            className,
          )}
          style={{
            boxShadow:
              "0px -0.5px 2px 0 #0D0D0F inset, -0.5px 0px 2px 0 #0D0D0F inset",
          }}
        >
          <div
            className={cn(
              "flex w-full flex-col items-center justify-center text-[5px] text-neutral-200",
              childrenClassName,
              backlit && "text-white",
            )}
          >
            {children}
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('KBtn component error:', error);
    return null;
  }
}

// Aceternity Logo component
function AceternityLogo() {
  try {
    return (
      <svg
        width="66"
        height="65"
        viewBox="0 0 66 65"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-3 w-3 text-white"
      >
        <path
          d="M8 8.05571C8 8.05571 54.9009 18.1782 57.8687 30.062C60.8365 41.9458 9.05432 57.4696 9.05432 57.4696"
          stroke="currentColor"
          strokeWidth="15"
          strokeMiterlimit="3.86874"
          strokeLinecap="round"
        />
      </svg>
    );
  } catch (error) {
    console.error('AceternityLogo component error:', error);
    return null;
  }
}