import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareMalaysianRinggitIconLight as SquareMalaysianRinggitIconLightClassic, SquareMalaysianRinggitIconRegular as SquareMalaysianRinggitIconRegularClassic, SquareMalaysianRinggitIconSolid as SquareMalaysianRinggitIconSolidClassic, SquareMalaysianRinggitIconThin as SquareMalaysianRinggitIconThinClassic } from "../static/classic/s.js";
import { SquareMalaysianRinggitIconDefault as SquareMalaysianRinggitIconDefaultDuotone, SquareMalaysianRinggitIconLight as SquareMalaysianRinggitIconLightDuotone, SquareMalaysianRinggitIconRegular as SquareMalaysianRinggitIconRegularDuotone, SquareMalaysianRinggitIconThin as SquareMalaysianRinggitIconThinDuotone } from "../static/duotone/s.js";
import { SquareMalaysianRinggitIconLight as SquareMalaysianRinggitIconLightSharp, SquareMalaysianRinggitIconRegular as SquareMalaysianRinggitIconRegularSharp, SquareMalaysianRinggitIconSolid as SquareMalaysianRinggitIconSolidSharp, SquareMalaysianRinggitIconThin as SquareMalaysianRinggitIconThinSharp } from "../static/sharp/s.js";
import { SquareMalaysianRinggitIconLight as SquareMalaysianRinggitIconLightSharpDuotone, SquareMalaysianRinggitIconRegular as SquareMalaysianRinggitIconRegularSharpDuotone, SquareMalaysianRinggitIconSolid as SquareMalaysianRinggitIconSolidSharpDuotone, SquareMalaysianRinggitIconThin as SquareMalaysianRinggitIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareMalaysianRinggitIconLightClassic,
    "regular": SquareMalaysianRinggitIconRegularClassic,
    "solid": SquareMalaysianRinggitIconSolidClassic,
    "thin": SquareMalaysianRinggitIconThinClassic,
  },
  "duotone": {
    "default": SquareMalaysianRinggitIconDefaultDuotone,
    "light": SquareMalaysianRinggitIconLightDuotone,
    "regular": SquareMalaysianRinggitIconRegularDuotone,
    "thin": SquareMalaysianRinggitIconThinDuotone,
  },
  "sharp": {
    "light": SquareMalaysianRinggitIconLightSharp,
    "regular": SquareMalaysianRinggitIconRegularSharp,
    "solid": SquareMalaysianRinggitIconSolidSharp,
    "thin": SquareMalaysianRinggitIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareMalaysianRinggitIconLightSharpDuotone,
    "regular": SquareMalaysianRinggitIconRegularSharpDuotone,
    "solid": SquareMalaysianRinggitIconSolidSharpDuotone,
    "thin": SquareMalaysianRinggitIconThinSharpDuotone,
  },
};

export const SquareMalaysianRinggitIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
