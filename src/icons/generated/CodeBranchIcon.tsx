import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CodeBranchIconLight as CodeBranchIconLightClassic, CodeBranchIconRegular as CodeBranchIconRegularClassic, CodeBranchIconSolid as CodeBranchIconSolidClassic, CodeBranchIconThin as CodeBranchIconThinClassic } from "../static/classic/c.js";
import { CodeBranchIconDefault as CodeBranchIconDefaultDuotone, CodeBranchIconLight as CodeBranchIconLightDuotone, CodeBranchIconRegular as CodeBranchIconRegularDuotone, CodeBranchIconThin as CodeBranchIconThinDuotone } from "../static/duotone/c.js";
import { CodeBranchIconLight as CodeBranchIconLightSharp, CodeBranchIconRegular as CodeBranchIconRegularSharp, CodeBranchIconSolid as CodeBranchIconSolidSharp, CodeBranchIconThin as CodeBranchIconThinSharp } from "../static/sharp/c.js";
import { CodeBranchIconLight as CodeBranchIconLightSharpDuotone, CodeBranchIconRegular as CodeBranchIconRegularSharpDuotone, CodeBranchIconSolid as CodeBranchIconSolidSharpDuotone, CodeBranchIconThin as CodeBranchIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CodeBranchIconLightClassic,
    "regular": CodeBranchIconRegularClassic,
    "solid": CodeBranchIconSolidClassic,
    "thin": CodeBranchIconThinClassic,
  },
  "duotone": {
    "default": CodeBranchIconDefaultDuotone,
    "light": CodeBranchIconLightDuotone,
    "regular": CodeBranchIconRegularDuotone,
    "thin": CodeBranchIconThinDuotone,
  },
  "sharp": {
    "light": CodeBranchIconLightSharp,
    "regular": CodeBranchIconRegularSharp,
    "solid": CodeBranchIconSolidSharp,
    "thin": CodeBranchIconThinSharp,
  },
  "sharp-duotone": {
    "light": CodeBranchIconLightSharpDuotone,
    "regular": CodeBranchIconRegularSharpDuotone,
    "solid": CodeBranchIconSolidSharpDuotone,
    "thin": CodeBranchIconThinSharpDuotone,
  },
};

export const CodeBranchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
