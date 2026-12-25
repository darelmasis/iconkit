import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleTerminalIconLight as RectangleTerminalIconLightClassic, RectangleTerminalIconRegular as RectangleTerminalIconRegularClassic, RectangleTerminalIconSolid as RectangleTerminalIconSolidClassic, RectangleTerminalIconThin as RectangleTerminalIconThinClassic } from "../static/classic/r.js";
import { RectangleTerminalIconDefault as RectangleTerminalIconDefaultDuotone, RectangleTerminalIconLight as RectangleTerminalIconLightDuotone, RectangleTerminalIconRegular as RectangleTerminalIconRegularDuotone, RectangleTerminalIconThin as RectangleTerminalIconThinDuotone } from "../static/duotone/r.js";
import { RectangleTerminalIconLight as RectangleTerminalIconLightSharp, RectangleTerminalIconRegular as RectangleTerminalIconRegularSharp, RectangleTerminalIconSolid as RectangleTerminalIconSolidSharp, RectangleTerminalIconThin as RectangleTerminalIconThinSharp } from "../static/sharp/r.js";
import { RectangleTerminalIconLight as RectangleTerminalIconLightSharpDuotone, RectangleTerminalIconRegular as RectangleTerminalIconRegularSharpDuotone, RectangleTerminalIconSolid as RectangleTerminalIconSolidSharpDuotone, RectangleTerminalIconThin as RectangleTerminalIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleTerminalIconLightClassic,
    "regular": RectangleTerminalIconRegularClassic,
    "solid": RectangleTerminalIconSolidClassic,
    "thin": RectangleTerminalIconThinClassic,
  },
  "duotone": {
    "default": RectangleTerminalIconDefaultDuotone,
    "light": RectangleTerminalIconLightDuotone,
    "regular": RectangleTerminalIconRegularDuotone,
    "thin": RectangleTerminalIconThinDuotone,
  },
  "sharp": {
    "light": RectangleTerminalIconLightSharp,
    "regular": RectangleTerminalIconRegularSharp,
    "solid": RectangleTerminalIconSolidSharp,
    "thin": RectangleTerminalIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleTerminalIconLightSharpDuotone,
    "regular": RectangleTerminalIconRegularSharpDuotone,
    "solid": RectangleTerminalIconSolidSharpDuotone,
    "thin": RectangleTerminalIconThinSharpDuotone,
  },
};

export const RectangleTerminalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
