import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareTerminalIconLight as SquareTerminalIconLightClassic, SquareTerminalIconRegular as SquareTerminalIconRegularClassic, SquareTerminalIconSolid as SquareTerminalIconSolidClassic, SquareTerminalIconThin as SquareTerminalIconThinClassic } from "../static/classic/s.js";
import { SquareTerminalIconDefault as SquareTerminalIconDefaultDuotone, SquareTerminalIconLight as SquareTerminalIconLightDuotone, SquareTerminalIconRegular as SquareTerminalIconRegularDuotone, SquareTerminalIconThin as SquareTerminalIconThinDuotone } from "../static/duotone/s.js";
import { SquareTerminalIconLight as SquareTerminalIconLightSharp, SquareTerminalIconRegular as SquareTerminalIconRegularSharp, SquareTerminalIconSolid as SquareTerminalIconSolidSharp, SquareTerminalIconThin as SquareTerminalIconThinSharp } from "../static/sharp/s.js";
import { SquareTerminalIconLight as SquareTerminalIconLightSharpDuotone, SquareTerminalIconRegular as SquareTerminalIconRegularSharpDuotone, SquareTerminalIconSolid as SquareTerminalIconSolidSharpDuotone, SquareTerminalIconThin as SquareTerminalIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareTerminalIconLightClassic,
    "regular": SquareTerminalIconRegularClassic,
    "solid": SquareTerminalIconSolidClassic,
    "thin": SquareTerminalIconThinClassic,
  },
  "duotone": {
    "default": SquareTerminalIconDefaultDuotone,
    "light": SquareTerminalIconLightDuotone,
    "regular": SquareTerminalIconRegularDuotone,
    "thin": SquareTerminalIconThinDuotone,
  },
  "sharp": {
    "light": SquareTerminalIconLightSharp,
    "regular": SquareTerminalIconRegularSharp,
    "solid": SquareTerminalIconSolidSharp,
    "thin": SquareTerminalIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareTerminalIconLightSharpDuotone,
    "regular": SquareTerminalIconRegularSharpDuotone,
    "solid": SquareTerminalIconSolidSharpDuotone,
    "thin": SquareTerminalIconThinSharpDuotone,
  },
};

export const SquareTerminalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
