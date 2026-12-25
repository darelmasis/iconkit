import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VirgoIconLight as VirgoIconLightClassic, VirgoIconRegular as VirgoIconRegularClassic, VirgoIconSolid as VirgoIconSolidClassic, VirgoIconThin as VirgoIconThinClassic } from "../static/classic/v.js";
import { VirgoIconLight as VirgoIconLightDuotone, VirgoIconRegular as VirgoIconRegularDuotone, VirgoIconThin as VirgoIconThinDuotone } from "../static/duotone/v.js";
import { VirgoIconLight as VirgoIconLightSharp, VirgoIconRegular as VirgoIconRegularSharp, VirgoIconSolid as VirgoIconSolidSharp, VirgoIconThin as VirgoIconThinSharp } from "../static/sharp/v.js";
import { VirgoIconLight as VirgoIconLightSharpDuotone, VirgoIconRegular as VirgoIconRegularSharpDuotone, VirgoIconThin as VirgoIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VirgoIconLightClassic,
    "regular": VirgoIconRegularClassic,
    "solid": VirgoIconSolidClassic,
    "thin": VirgoIconThinClassic,
  },
  "duotone": {
    "light": VirgoIconLightDuotone,
    "regular": VirgoIconRegularDuotone,
    "thin": VirgoIconThinDuotone,
  },
  "sharp": {
    "light": VirgoIconLightSharp,
    "regular": VirgoIconRegularSharp,
    "solid": VirgoIconSolidSharp,
    "thin": VirgoIconThinSharp,
  },
  "sharp-duotone": {
    "light": VirgoIconLightSharpDuotone,
    "regular": VirgoIconRegularSharpDuotone,
    "thin": VirgoIconThinSharpDuotone,
  },
};

export const VirgoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
