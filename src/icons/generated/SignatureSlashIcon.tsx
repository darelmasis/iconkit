import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SignatureSlashIconLight as SignatureSlashIconLightClassic, SignatureSlashIconRegular as SignatureSlashIconRegularClassic, SignatureSlashIconSolid as SignatureSlashIconSolidClassic, SignatureSlashIconThin as SignatureSlashIconThinClassic } from "../static/classic/s.js";
import { SignatureSlashIconDefault as SignatureSlashIconDefaultDuotone, SignatureSlashIconLight as SignatureSlashIconLightDuotone, SignatureSlashIconRegular as SignatureSlashIconRegularDuotone, SignatureSlashIconThin as SignatureSlashIconThinDuotone } from "../static/duotone/s.js";
import { SignatureSlashIconLight as SignatureSlashIconLightSharp, SignatureSlashIconRegular as SignatureSlashIconRegularSharp, SignatureSlashIconSolid as SignatureSlashIconSolidSharp, SignatureSlashIconThin as SignatureSlashIconThinSharp } from "../static/sharp/s.js";
import { SignatureSlashIconLight as SignatureSlashIconLightSharpDuotone, SignatureSlashIconRegular as SignatureSlashIconRegularSharpDuotone, SignatureSlashIconSolid as SignatureSlashIconSolidSharpDuotone, SignatureSlashIconThin as SignatureSlashIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SignatureSlashIconLightClassic,
    "regular": SignatureSlashIconRegularClassic,
    "solid": SignatureSlashIconSolidClassic,
    "thin": SignatureSlashIconThinClassic,
  },
  "duotone": {
    "default": SignatureSlashIconDefaultDuotone,
    "light": SignatureSlashIconLightDuotone,
    "regular": SignatureSlashIconRegularDuotone,
    "thin": SignatureSlashIconThinDuotone,
  },
  "sharp": {
    "light": SignatureSlashIconLightSharp,
    "regular": SignatureSlashIconRegularSharp,
    "solid": SignatureSlashIconSolidSharp,
    "thin": SignatureSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": SignatureSlashIconLightSharpDuotone,
    "regular": SignatureSlashIconRegularSharpDuotone,
    "solid": SignatureSlashIconSolidSharpDuotone,
    "thin": SignatureSlashIconThinSharpDuotone,
  },
};

export const SignatureSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
