import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OliveBranchIconLight as OliveBranchIconLightClassic, OliveBranchIconRegular as OliveBranchIconRegularClassic, OliveBranchIconSolid as OliveBranchIconSolidClassic, OliveBranchIconThin as OliveBranchIconThinClassic } from "../static/classic/o.js";
import { OliveBranchIconDefault as OliveBranchIconDefaultDuotone, OliveBranchIconLight as OliveBranchIconLightDuotone, OliveBranchIconRegular as OliveBranchIconRegularDuotone, OliveBranchIconThin as OliveBranchIconThinDuotone } from "../static/duotone/o.js";
import { OliveBranchIconLight as OliveBranchIconLightSharp, OliveBranchIconRegular as OliveBranchIconRegularSharp, OliveBranchIconSolid as OliveBranchIconSolidSharp, OliveBranchIconThin as OliveBranchIconThinSharp } from "../static/sharp/o.js";
import { OliveBranchIconLight as OliveBranchIconLightSharpDuotone, OliveBranchIconRegular as OliveBranchIconRegularSharpDuotone, OliveBranchIconSolid as OliveBranchIconSolidSharpDuotone, OliveBranchIconThin as OliveBranchIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OliveBranchIconLightClassic,
    "regular": OliveBranchIconRegularClassic,
    "solid": OliveBranchIconSolidClassic,
    "thin": OliveBranchIconThinClassic,
  },
  "duotone": {
    "default": OliveBranchIconDefaultDuotone,
    "light": OliveBranchIconLightDuotone,
    "regular": OliveBranchIconRegularDuotone,
    "thin": OliveBranchIconThinDuotone,
  },
  "sharp": {
    "light": OliveBranchIconLightSharp,
    "regular": OliveBranchIconRegularSharp,
    "solid": OliveBranchIconSolidSharp,
    "thin": OliveBranchIconThinSharp,
  },
  "sharp-duotone": {
    "light": OliveBranchIconLightSharpDuotone,
    "regular": OliveBranchIconRegularSharpDuotone,
    "solid": OliveBranchIconSolidSharpDuotone,
    "thin": OliveBranchIconThinSharpDuotone,
  },
};

export const OliveBranchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
