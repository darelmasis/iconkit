import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BinaryLockIconLight as BinaryLockIconLightClassic, BinaryLockIconRegular as BinaryLockIconRegularClassic, BinaryLockIconSolid as BinaryLockIconSolidClassic, BinaryLockIconThin as BinaryLockIconThinClassic } from "../static/classic/b.js";
import { BinaryLockIconDefault as BinaryLockIconDefaultDuotone, BinaryLockIconLight as BinaryLockIconLightDuotone, BinaryLockIconRegular as BinaryLockIconRegularDuotone, BinaryLockIconThin as BinaryLockIconThinDuotone } from "../static/duotone/b.js";
import { BinaryLockIconLight as BinaryLockIconLightSharp, BinaryLockIconRegular as BinaryLockIconRegularSharp, BinaryLockIconSolid as BinaryLockIconSolidSharp, BinaryLockIconThin as BinaryLockIconThinSharp } from "../static/sharp/b.js";
import { BinaryLockIconLight as BinaryLockIconLightSharpDuotone, BinaryLockIconRegular as BinaryLockIconRegularSharpDuotone, BinaryLockIconSolid as BinaryLockIconSolidSharpDuotone, BinaryLockIconThin as BinaryLockIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BinaryLockIconLightClassic,
    "regular": BinaryLockIconRegularClassic,
    "solid": BinaryLockIconSolidClassic,
    "thin": BinaryLockIconThinClassic,
  },
  "duotone": {
    "default": BinaryLockIconDefaultDuotone,
    "light": BinaryLockIconLightDuotone,
    "regular": BinaryLockIconRegularDuotone,
    "thin": BinaryLockIconThinDuotone,
  },
  "sharp": {
    "light": BinaryLockIconLightSharp,
    "regular": BinaryLockIconRegularSharp,
    "solid": BinaryLockIconSolidSharp,
    "thin": BinaryLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": BinaryLockIconLightSharpDuotone,
    "regular": BinaryLockIconRegularSharpDuotone,
    "solid": BinaryLockIconSolidSharpDuotone,
    "thin": BinaryLockIconThinSharpDuotone,
  },
};

export const BinaryLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
