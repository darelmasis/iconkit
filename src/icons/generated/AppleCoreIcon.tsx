import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AppleCoreIconLight as AppleCoreIconLightClassic, AppleCoreIconRegular as AppleCoreIconRegularClassic, AppleCoreIconSolid as AppleCoreIconSolidClassic, AppleCoreIconThin as AppleCoreIconThinClassic } from "../static/classic/a.js";
import { AppleCoreIconDefault as AppleCoreIconDefaultDuotone, AppleCoreIconLight as AppleCoreIconLightDuotone, AppleCoreIconRegular as AppleCoreIconRegularDuotone, AppleCoreIconThin as AppleCoreIconThinDuotone } from "../static/duotone/a.js";
import { AppleCoreIconLight as AppleCoreIconLightSharp, AppleCoreIconRegular as AppleCoreIconRegularSharp, AppleCoreIconSolid as AppleCoreIconSolidSharp, AppleCoreIconThin as AppleCoreIconThinSharp } from "../static/sharp/a.js";
import { AppleCoreIconLight as AppleCoreIconLightSharpDuotone, AppleCoreIconRegular as AppleCoreIconRegularSharpDuotone, AppleCoreIconSolid as AppleCoreIconSolidSharpDuotone, AppleCoreIconThin as AppleCoreIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AppleCoreIconLightClassic,
    "regular": AppleCoreIconRegularClassic,
    "solid": AppleCoreIconSolidClassic,
    "thin": AppleCoreIconThinClassic,
  },
  "duotone": {
    "default": AppleCoreIconDefaultDuotone,
    "light": AppleCoreIconLightDuotone,
    "regular": AppleCoreIconRegularDuotone,
    "thin": AppleCoreIconThinDuotone,
  },
  "sharp": {
    "light": AppleCoreIconLightSharp,
    "regular": AppleCoreIconRegularSharp,
    "solid": AppleCoreIconSolidSharp,
    "thin": AppleCoreIconThinSharp,
  },
  "sharp-duotone": {
    "light": AppleCoreIconLightSharpDuotone,
    "regular": AppleCoreIconRegularSharpDuotone,
    "solid": AppleCoreIconSolidSharpDuotone,
    "thin": AppleCoreIconThinSharpDuotone,
  },
};

export const AppleCoreIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
