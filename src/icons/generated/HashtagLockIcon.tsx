import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HashtagLockIconLight as HashtagLockIconLightClassic, HashtagLockIconRegular as HashtagLockIconRegularClassic, HashtagLockIconSolid as HashtagLockIconSolidClassic, HashtagLockIconThin as HashtagLockIconThinClassic } from "../static/classic/h.js";
import { HashtagLockIconDefault as HashtagLockIconDefaultDuotone, HashtagLockIconLight as HashtagLockIconLightDuotone, HashtagLockIconRegular as HashtagLockIconRegularDuotone, HashtagLockIconThin as HashtagLockIconThinDuotone } from "../static/duotone/h.js";
import { HashtagLockIconLight as HashtagLockIconLightSharp, HashtagLockIconRegular as HashtagLockIconRegularSharp, HashtagLockIconSolid as HashtagLockIconSolidSharp, HashtagLockIconThin as HashtagLockIconThinSharp } from "../static/sharp/h.js";
import { HashtagLockIconLight as HashtagLockIconLightSharpDuotone, HashtagLockIconRegular as HashtagLockIconRegularSharpDuotone, HashtagLockIconSolid as HashtagLockIconSolidSharpDuotone, HashtagLockIconThin as HashtagLockIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HashtagLockIconLightClassic,
    "regular": HashtagLockIconRegularClassic,
    "solid": HashtagLockIconSolidClassic,
    "thin": HashtagLockIconThinClassic,
  },
  "duotone": {
    "default": HashtagLockIconDefaultDuotone,
    "light": HashtagLockIconLightDuotone,
    "regular": HashtagLockIconRegularDuotone,
    "thin": HashtagLockIconThinDuotone,
  },
  "sharp": {
    "light": HashtagLockIconLightSharp,
    "regular": HashtagLockIconRegularSharp,
    "solid": HashtagLockIconSolidSharp,
    "thin": HashtagLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": HashtagLockIconLightSharpDuotone,
    "regular": HashtagLockIconRegularSharpDuotone,
    "solid": HashtagLockIconSolidSharpDuotone,
    "thin": HashtagLockIconThinSharpDuotone,
  },
};

export const HashtagLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
