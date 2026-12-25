import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SlotMachineIconLight as SlotMachineIconLightClassic, SlotMachineIconRegular as SlotMachineIconRegularClassic, SlotMachineIconSolid as SlotMachineIconSolidClassic, SlotMachineIconThin as SlotMachineIconThinClassic } from "../static/classic/s.js";
import { SlotMachineIconDefault as SlotMachineIconDefaultDuotone, SlotMachineIconLight as SlotMachineIconLightDuotone, SlotMachineIconRegular as SlotMachineIconRegularDuotone, SlotMachineIconThin as SlotMachineIconThinDuotone } from "../static/duotone/s.js";
import { SlotMachineIconLight as SlotMachineIconLightSharp, SlotMachineIconRegular as SlotMachineIconRegularSharp, SlotMachineIconSolid as SlotMachineIconSolidSharp, SlotMachineIconThin as SlotMachineIconThinSharp } from "../static/sharp/s.js";
import { SlotMachineIconLight as SlotMachineIconLightSharpDuotone, SlotMachineIconRegular as SlotMachineIconRegularSharpDuotone, SlotMachineIconSolid as SlotMachineIconSolidSharpDuotone, SlotMachineIconThin as SlotMachineIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SlotMachineIconLightClassic,
    "regular": SlotMachineIconRegularClassic,
    "solid": SlotMachineIconSolidClassic,
    "thin": SlotMachineIconThinClassic,
  },
  "duotone": {
    "default": SlotMachineIconDefaultDuotone,
    "light": SlotMachineIconLightDuotone,
    "regular": SlotMachineIconRegularDuotone,
    "thin": SlotMachineIconThinDuotone,
  },
  "sharp": {
    "light": SlotMachineIconLightSharp,
    "regular": SlotMachineIconRegularSharp,
    "solid": SlotMachineIconSolidSharp,
    "thin": SlotMachineIconThinSharp,
  },
  "sharp-duotone": {
    "light": SlotMachineIconLightSharpDuotone,
    "regular": SlotMachineIconRegularSharpDuotone,
    "solid": SlotMachineIconSolidSharpDuotone,
    "thin": SlotMachineIconThinSharpDuotone,
  },
};

export const SlotMachineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
