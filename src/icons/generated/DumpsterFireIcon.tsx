import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DumpsterFireIconLight as DumpsterFireIconLightClassic, DumpsterFireIconRegular as DumpsterFireIconRegularClassic, DumpsterFireIconSolid as DumpsterFireIconSolidClassic, DumpsterFireIconThin as DumpsterFireIconThinClassic } from "../static/classic/d.js";
import { DumpsterFireIconDefault as DumpsterFireIconDefaultDuotone, DumpsterFireIconLight as DumpsterFireIconLightDuotone, DumpsterFireIconRegular as DumpsterFireIconRegularDuotone, DumpsterFireIconThin as DumpsterFireIconThinDuotone } from "../static/duotone/d.js";
import { DumpsterFireIconLight as DumpsterFireIconLightSharp, DumpsterFireIconRegular as DumpsterFireIconRegularSharp, DumpsterFireIconSolid as DumpsterFireIconSolidSharp, DumpsterFireIconThin as DumpsterFireIconThinSharp } from "../static/sharp/d.js";
import { DumpsterFireIconLight as DumpsterFireIconLightSharpDuotone, DumpsterFireIconRegular as DumpsterFireIconRegularSharpDuotone, DumpsterFireIconSolid as DumpsterFireIconSolidSharpDuotone, DumpsterFireIconThin as DumpsterFireIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DumpsterFireIconLightClassic,
    "regular": DumpsterFireIconRegularClassic,
    "solid": DumpsterFireIconSolidClassic,
    "thin": DumpsterFireIconThinClassic,
  },
  "duotone": {
    "default": DumpsterFireIconDefaultDuotone,
    "light": DumpsterFireIconLightDuotone,
    "regular": DumpsterFireIconRegularDuotone,
    "thin": DumpsterFireIconThinDuotone,
  },
  "sharp": {
    "light": DumpsterFireIconLightSharp,
    "regular": DumpsterFireIconRegularSharp,
    "solid": DumpsterFireIconSolidSharp,
    "thin": DumpsterFireIconThinSharp,
  },
  "sharp-duotone": {
    "light": DumpsterFireIconLightSharpDuotone,
    "regular": DumpsterFireIconRegularSharpDuotone,
    "solid": DumpsterFireIconSolidSharpDuotone,
    "thin": DumpsterFireIconThinSharpDuotone,
  },
};

export const DumpsterFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
