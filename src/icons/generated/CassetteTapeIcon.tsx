import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CassetteTapeIconLight as CassetteTapeIconLightClassic, CassetteTapeIconRegular as CassetteTapeIconRegularClassic, CassetteTapeIconSolid as CassetteTapeIconSolidClassic, CassetteTapeIconThin as CassetteTapeIconThinClassic } from "../static/classic/c.js";
import { CassetteTapeIconDefault as CassetteTapeIconDefaultDuotone, CassetteTapeIconLight as CassetteTapeIconLightDuotone, CassetteTapeIconRegular as CassetteTapeIconRegularDuotone, CassetteTapeIconThin as CassetteTapeIconThinDuotone } from "../static/duotone/c.js";
import { CassetteTapeIconLight as CassetteTapeIconLightSharp, CassetteTapeIconRegular as CassetteTapeIconRegularSharp, CassetteTapeIconSolid as CassetteTapeIconSolidSharp, CassetteTapeIconThin as CassetteTapeIconThinSharp } from "../static/sharp/c.js";
import { CassetteTapeIconLight as CassetteTapeIconLightSharpDuotone, CassetteTapeIconRegular as CassetteTapeIconRegularSharpDuotone, CassetteTapeIconSolid as CassetteTapeIconSolidSharpDuotone, CassetteTapeIconThin as CassetteTapeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CassetteTapeIconLightClassic,
    "regular": CassetteTapeIconRegularClassic,
    "solid": CassetteTapeIconSolidClassic,
    "thin": CassetteTapeIconThinClassic,
  },
  "duotone": {
    "default": CassetteTapeIconDefaultDuotone,
    "light": CassetteTapeIconLightDuotone,
    "regular": CassetteTapeIconRegularDuotone,
    "thin": CassetteTapeIconThinDuotone,
  },
  "sharp": {
    "light": CassetteTapeIconLightSharp,
    "regular": CassetteTapeIconRegularSharp,
    "solid": CassetteTapeIconSolidSharp,
    "thin": CassetteTapeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CassetteTapeIconLightSharpDuotone,
    "regular": CassetteTapeIconRegularSharpDuotone,
    "solid": CassetteTapeIconSolidSharpDuotone,
    "thin": CassetteTapeIconThinSharpDuotone,
  },
};

export const CassetteTapeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
