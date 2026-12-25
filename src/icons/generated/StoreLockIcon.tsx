import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StoreLockIconLight as StoreLockIconLightClassic, StoreLockIconRegular as StoreLockIconRegularClassic, StoreLockIconSolid as StoreLockIconSolidClassic, StoreLockIconThin as StoreLockIconThinClassic } from "../static/classic/s.js";
import { StoreLockIconDefault as StoreLockIconDefaultDuotone, StoreLockIconLight as StoreLockIconLightDuotone, StoreLockIconRegular as StoreLockIconRegularDuotone, StoreLockIconThin as StoreLockIconThinDuotone } from "../static/duotone/s.js";
import { StoreLockIconLight as StoreLockIconLightSharp, StoreLockIconRegular as StoreLockIconRegularSharp, StoreLockIconSolid as StoreLockIconSolidSharp, StoreLockIconThin as StoreLockIconThinSharp } from "../static/sharp/s.js";
import { StoreLockIconLight as StoreLockIconLightSharpDuotone, StoreLockIconRegular as StoreLockIconRegularSharpDuotone, StoreLockIconSolid as StoreLockIconSolidSharpDuotone, StoreLockIconThin as StoreLockIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StoreLockIconLightClassic,
    "regular": StoreLockIconRegularClassic,
    "solid": StoreLockIconSolidClassic,
    "thin": StoreLockIconThinClassic,
  },
  "duotone": {
    "default": StoreLockIconDefaultDuotone,
    "light": StoreLockIconLightDuotone,
    "regular": StoreLockIconRegularDuotone,
    "thin": StoreLockIconThinDuotone,
  },
  "sharp": {
    "light": StoreLockIconLightSharp,
    "regular": StoreLockIconRegularSharp,
    "solid": StoreLockIconSolidSharp,
    "thin": StoreLockIconThinSharp,
  },
  "sharp-duotone": {
    "light": StoreLockIconLightSharpDuotone,
    "regular": StoreLockIconRegularSharpDuotone,
    "solid": StoreLockIconSolidSharpDuotone,
    "thin": StoreLockIconThinSharpDuotone,
  },
};

export const StoreLockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
