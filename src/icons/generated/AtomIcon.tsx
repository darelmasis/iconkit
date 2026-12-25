import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AtomIconLight as AtomIconLightClassic, AtomIconRegular as AtomIconRegularClassic, AtomIconSolid as AtomIconSolidClassic, AtomIconThin as AtomIconThinClassic } from "../static/classic/a.js";
import { AtomIconDefault as AtomIconDefaultDuotone, AtomIconLight as AtomIconLightDuotone, AtomIconRegular as AtomIconRegularDuotone, AtomIconThin as AtomIconThinDuotone } from "../static/duotone/a.js";
import { AtomIconLight as AtomIconLightSharp, AtomIconRegular as AtomIconRegularSharp, AtomIconSolid as AtomIconSolidSharp, AtomIconThin as AtomIconThinSharp } from "../static/sharp/a.js";
import { AtomIconLight as AtomIconLightSharpDuotone, AtomIconRegular as AtomIconRegularSharpDuotone, AtomIconSolid as AtomIconSolidSharpDuotone, AtomIconThin as AtomIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AtomIconLightClassic,
    "regular": AtomIconRegularClassic,
    "solid": AtomIconSolidClassic,
    "thin": AtomIconThinClassic,
  },
  "duotone": {
    "default": AtomIconDefaultDuotone,
    "light": AtomIconLightDuotone,
    "regular": AtomIconRegularDuotone,
    "thin": AtomIconThinDuotone,
  },
  "sharp": {
    "light": AtomIconLightSharp,
    "regular": AtomIconRegularSharp,
    "solid": AtomIconSolidSharp,
    "thin": AtomIconThinSharp,
  },
  "sharp-duotone": {
    "light": AtomIconLightSharpDuotone,
    "regular": AtomIconRegularSharpDuotone,
    "solid": AtomIconSolidSharpDuotone,
    "thin": AtomIconThinSharpDuotone,
  },
};

export const AtomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
