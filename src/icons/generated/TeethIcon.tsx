import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TeethIconLight as TeethIconLightClassic, TeethIconRegular as TeethIconRegularClassic, TeethIconSolid as TeethIconSolidClassic, TeethIconThin as TeethIconThinClassic } from "../static/classic/t.js";
import { TeethIconDefault as TeethIconDefaultDuotone, TeethIconLight as TeethIconLightDuotone, TeethIconRegular as TeethIconRegularDuotone, TeethIconThin as TeethIconThinDuotone } from "../static/duotone/t.js";
import { TeethIconLight as TeethIconLightSharp, TeethIconRegular as TeethIconRegularSharp, TeethIconSolid as TeethIconSolidSharp, TeethIconThin as TeethIconThinSharp } from "../static/sharp/t.js";
import { TeethIconLight as TeethIconLightSharpDuotone, TeethIconRegular as TeethIconRegularSharpDuotone, TeethIconSolid as TeethIconSolidSharpDuotone, TeethIconThin as TeethIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TeethIconLightClassic,
    "regular": TeethIconRegularClassic,
    "solid": TeethIconSolidClassic,
    "thin": TeethIconThinClassic,
  },
  "duotone": {
    "default": TeethIconDefaultDuotone,
    "light": TeethIconLightDuotone,
    "regular": TeethIconRegularDuotone,
    "thin": TeethIconThinDuotone,
  },
  "sharp": {
    "light": TeethIconLightSharp,
    "regular": TeethIconRegularSharp,
    "solid": TeethIconSolidSharp,
    "thin": TeethIconThinSharp,
  },
  "sharp-duotone": {
    "light": TeethIconLightSharpDuotone,
    "regular": TeethIconRegularSharpDuotone,
    "solid": TeethIconSolidSharpDuotone,
    "thin": TeethIconThinSharpDuotone,
  },
};

export const TeethIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
