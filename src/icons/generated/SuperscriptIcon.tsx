import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SuperscriptIconLight as SuperscriptIconLightClassic, SuperscriptIconRegular as SuperscriptIconRegularClassic, SuperscriptIconSolid as SuperscriptIconSolidClassic, SuperscriptIconThin as SuperscriptIconThinClassic } from "../static/classic/s.js";
import { SuperscriptIconDefault as SuperscriptIconDefaultDuotone, SuperscriptIconLight as SuperscriptIconLightDuotone, SuperscriptIconRegular as SuperscriptIconRegularDuotone, SuperscriptIconThin as SuperscriptIconThinDuotone } from "../static/duotone/s.js";
import { SuperscriptIconLight as SuperscriptIconLightSharp, SuperscriptIconRegular as SuperscriptIconRegularSharp, SuperscriptIconSolid as SuperscriptIconSolidSharp, SuperscriptIconThin as SuperscriptIconThinSharp } from "../static/sharp/s.js";
import { SuperscriptIconLight as SuperscriptIconLightSharpDuotone, SuperscriptIconRegular as SuperscriptIconRegularSharpDuotone, SuperscriptIconSolid as SuperscriptIconSolidSharpDuotone, SuperscriptIconThin as SuperscriptIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SuperscriptIconLightClassic,
    "regular": SuperscriptIconRegularClassic,
    "solid": SuperscriptIconSolidClassic,
    "thin": SuperscriptIconThinClassic,
  },
  "duotone": {
    "default": SuperscriptIconDefaultDuotone,
    "light": SuperscriptIconLightDuotone,
    "regular": SuperscriptIconRegularDuotone,
    "thin": SuperscriptIconThinDuotone,
  },
  "sharp": {
    "light": SuperscriptIconLightSharp,
    "regular": SuperscriptIconRegularSharp,
    "solid": SuperscriptIconSolidSharp,
    "thin": SuperscriptIconThinSharp,
  },
  "sharp-duotone": {
    "light": SuperscriptIconLightSharpDuotone,
    "regular": SuperscriptIconRegularSharpDuotone,
    "solid": SuperscriptIconSolidSharpDuotone,
    "thin": SuperscriptIconThinSharpDuotone,
  },
};

export const SuperscriptIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
